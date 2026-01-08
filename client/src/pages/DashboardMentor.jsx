import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaCalendarAlt, FaClock, FaUsers, FaVideo, FaMapMarkerAlt, FaUser } from 'react-icons/fa';

const DashboardMentor = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [bookingsRes, slotsRes] = await Promise.all([
        api.get('/bookings/mentor-bookings'),
        api.get('/slots/mentor/my-slots'),
      ]);
      setBookings(bookingsRes.data.bookings);
      setSlots(slotsRes.data.slots);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const upcomingBookings = bookings.filter(
    (booking) => new Date(booking.date) >= new Date() && booking.paymentStatus === 'completed'
  );

  const groupedBookings = upcomingBookings.reduce((acc, booking) => {
    const key = `${booking.date}_${booking.time}`;
    if (!acc[key]) {
      acc[key] = {
        date: booking.date,
        time: booking.time,
        sessionType: booking.sessionType,
        venue: booking.venue,
        meetingLink: booking.meetingLink,
        participants: [],
      };
    }
    acc[key].participants.push(booking.userId);
    return acc;
  }, {});

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-2">
              Mentor Dashboard
            </h1>
            <p className="text-grey">Manage your sessions and participants</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-soft">
              <p className="text-grey mb-2">Total Sessions</p>
              <p className="text-3xl font-bold gradient-text">{slots.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-soft">
              <p className="text-grey mb-2">Upcoming Sessions</p>
              <p className="text-3xl font-bold text-secondary">{upcomingBookings.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-soft">
              <p className="text-grey mb-2">Total Participants</p>
              <p className="text-3xl font-bold text-accent">{bookings.length}</p>
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="mb-12">
            <h2 className="text-2xl font-heading font-semibold mb-6">Upcoming Sessions</h2>
            {Object.keys(groupedBookings).length === 0 ? (
              <p className="text-grey">No upcoming sessions</p>
            ) : (
              <div className="space-y-6">
                {Object.values(groupedBookings).map((session, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-2xl shadow-soft"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-text mb-2">
                          {format(new Date(session.date), 'MMM dd, yyyy')}
                        </h3>
                        <div className="flex items-center space-x-4 text-grey">
                          <div className="flex items-center space-x-2">
                            <FaClock />
                            <span>{session.time}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            {session.sessionType === 'online' ? (
                              <>
                                <FaVideo />
                                <span>Online</span>
                              </>
                            ) : (
                              <>
                                <FaMapMarkerAlt />
                                <span>Offline</span>
                              </>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <FaUsers />
                            <span>{session.participants.length} participants</span>
                          </div>
                        </div>
                        {session.sessionType === 'offline' && session.venue && (
                          <p className="text-sm text-grey mt-2">Venue: {session.venue}</p>
                        )}
                        {session.sessionType === 'online' && session.meetingLink && (
                          <a
                            href={session.meetingLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline text-sm mt-2 inline-block"
                          >
                            Meeting Link: {session.meetingLink}
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-text mb-3">Participants</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {session.participants.map((participant, idx) => (
                          <div
                            key={idx}
                            className="flex items-center space-x-3 p-3 bg-background rounded-xl"
                          >
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <FaUser className="text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-text">{participant.name}</p>
                              <p className="text-sm text-grey">{participant.email}</p>
                              <p className="text-sm text-grey">{participant.phone}</p>
                              <p className="text-sm text-grey">{participant.city}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DashboardMentor;

