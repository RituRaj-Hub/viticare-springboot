import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaCalendarAlt, FaClock, FaVideo, FaMapMarkerAlt, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const DashboardClient = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings/my-bookings');
      setBookings(response.data.bookings);
    } catch (error) {
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const upcomingBookings = bookings.filter(
    (booking) => new Date(booking.date) >= new Date() && booking.paymentStatus === 'completed'
  );
  const pastBookings = bookings.filter(
    (booking) => new Date(booking.date) < new Date() || booking.paymentStatus !== 'completed'
  );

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
              Welcome, {user?.name}
            </h1>
            <p className="text-grey">Manage your healing sessions</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-soft">
              <p className="text-grey mb-2">Total Bookings</p>
              <p className="text-3xl font-bold gradient-text">{bookings.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-soft">
              <p className="text-grey mb-2">Upcoming Sessions</p>
              <p className="text-3xl font-bold text-secondary">{upcomingBookings.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-soft">
              <p className="text-grey mb-2">Completed</p>
              <p className="text-3xl font-bold text-accent">{pastBookings.length}</p>
            </div>
          </div>

          <div className="mb-8">
            <Link
              to="/book"
              className="inline-block px-6 py-3 rounded-xl gradient-primary text-white font-semibold shadow-glow hover:opacity-90 transition-opacity"
            >
              Book New Session
            </Link>
          </div>

          {/* Upcoming Sessions */}
          {upcomingBookings.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-heading font-semibold mb-6">Upcoming Sessions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingBookings.map((booking) => (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-2xl shadow-soft"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-text mb-2">
                          {format(new Date(booking.date), 'MMM dd, yyyy')}
                        </h3>
                        <div className="flex items-center space-x-2 text-grey mb-2">
                          <FaClock />
                          <span>{booking.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-grey">
                          {booking.sessionType === 'online' ? (
                            <>
                              <FaVideo />
                              <span>Online Session</span>
                            </>
                          ) : (
                            <>
                              <FaMapMarkerAlt />
                              <span>Offline Session</span>
                            </>
                          )}
                        </div>
                      </div>
                      <FaCheckCircle className="text-secondary text-2xl" />
                    </div>
                    {booking.sessionType === 'offline' && booking.venue && (
                      <p className="text-sm text-grey mb-2">Venue: {booking.venue}</p>
                    )}
                    {booking.sessionType === 'online' && booking.meetingLink && (
                      <a
                        href={booking.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm"
                      >
                        Join Meeting
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Past Sessions */}
          {pastBookings.length > 0 && (
            <div>
              <h2 className="text-2xl font-heading font-semibold mb-6">Past Sessions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pastBookings.map((booking) => (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-2xl shadow-soft opacity-75"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-text mb-2">
                          {format(new Date(booking.date), 'MMM dd, yyyy')}
                        </h3>
                        <div className="flex items-center space-x-2 text-grey mb-2">
                          <FaClock />
                          <span>{booking.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-grey">
                          {booking.sessionType === 'online' ? (
                            <>
                              <FaVideo />
                              <span>Online Session</span>
                            </>
                          ) : (
                            <>
                              <FaMapMarkerAlt />
                              <span>Offline Session</span>
                            </>
                          )}
                        </div>
                      </div>
                      {booking.paymentStatus === 'completed' ? (
                        <FaCheckCircle className="text-secondary text-2xl" />
                      ) : (
                        <FaTimesCircle className="text-grey text-2xl" />
                      )}
                    </div>
                    {booking.paymentStatus !== 'completed' && (
                      <p className="text-sm text-grey">Payment: {booking.paymentStatus}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {bookings.length === 0 && !loading && (
            <div className="text-center py-12">
              <p className="text-grey mb-4">No bookings yet</p>
              <Link
                to="/book"
                className="inline-block px-6 py-3 rounded-xl gradient-primary text-white font-semibold shadow-glow hover:opacity-90 transition-opacity"
              >
                Book Your First Session
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DashboardClient;

