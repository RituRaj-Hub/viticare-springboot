import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaCalendarAlt, FaClock, FaUsers, FaVideo, FaMapMarkerAlt } from 'react-icons/fa';

const BookSession = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [slots, setSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [sessionType, setSessionType] = useState('online');
  const [selectedVenue, setSelectedVenue] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [meetingLink, setMeetingLink] = useState('');
  const [loading, setLoading] = useState(false);

  // Venue options
  const venues = [
    { key: 'patna', name: 'Patna', address: 'Community Hall, Patna Central, Near Gandhi Maidan, Patna - 800001' },
    { key: 'delhi', name: 'Delhi', address: 'Wellness Center, Connaught Place, Block A, New Delhi - 110001' },
    { key: 'pune', name: 'Pune', address: 'Healing Space, Koregaon Park, Lane 5, Pune - 411001' },
    { key: 'bangalore', name: 'Bangalore', address: 'Support Center, Indiranagar, 100 Feet Road, Bangalore - 560038' },
  ];

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchSlots();
  }, [selectedDate]);

  const fetchSlots = async () => {
    try {
      const params = selectedDate ? { date: selectedDate } : {};
      const response = await api.get('/slots/available', { params });
      setSlots(response.data.slots);
    } catch (error) {
      toast.error('Failed to fetch slots');
    }
  };

  const handleBookSlot = async () => {
    if (!selectedSlot) {
      toast.error('Please select a slot');
      return;
    }

    if (sessionType === 'offline' && !selectedVenue) {
      toast.error('Please select a venue for offline session');
      return;
    }

    setLoading(true);
    try {
      // Get venue address for selected venue
      const venueDetails = venues.find(v => v.key === selectedVenue);
      const finalVenue = sessionType === 'offline' && venueDetails 
        ? `${venueDetails.name} - ${venueDetails.address}` 
        : '';

      // Create booking
      const bookingResponse = await api.post('/bookings', {
        slotId: selectedSlot._id,
        sessionType,
        venue: finalVenue,
        meetingLink: sessionType === 'online' ? meetingLink : '',
      });

      const booking = bookingResponse.data.booking;

      // Check if demo mode (no Razorpay keys)
      const orderResponse = await api.post('/payments/create-order', {
        bookingId: booking._id,
      });

      const order = orderResponse.data.order;

      // DEMO MODE: Skip Razorpay, complete payment directly
      if (orderResponse.data.demo || !window.Razorpay) {
        // Use demo payment endpoint
        await api.post('/payments/demo', {
          bookingId: booking._id,
        });

        // Confirm payment
        await api.post('/bookings/confirm-payment', {
          bookingId: booking._id,
          razorpayOrderId: order.id,
          razorpayPaymentId: `demo_payment_${Date.now()}`,
          paymentId: `demo_payment_${Date.now()}`,
        });

        toast.success('🎉 Booking confirmed! (Demo Mode - No real payment)');
        navigate('/dashboard');
        return;
      }

      // REAL PAYMENT MODE: Use Razorpay
      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: 'VitiCare',
        description: 'Healing Session Booking',
        order_id: order.id,
        handler: async function (response) {
          try {
            await api.post('/payments/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              bookingId: booking._id,
            });

            await api.post('/bookings/confirm-payment', {
              bookingId: booking._id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              paymentId: response.razorpay_payment_id,
            });

            toast.success('Booking confirmed! Check your email for details.');
            navigate('/dashboard');
          } catch (error) {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: '#6C63FF',
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">
              Book Your <span className="gradient-text">Healing Session</span>
            </h1>
            <p className="text-xl text-grey">Choose a date, time, and session type</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Date & Slot Selection */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-soft">
                <h2 className="text-2xl font-heading font-semibold mb-4 flex items-center space-x-2">
                  <FaCalendarAlt className="text-primary" />
                  <span>Select Date</span>
                </h2>
                <input
                  type="date"
                  min={format(new Date(), 'yyyy-MM-dd')}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
              </div>

              {selectedDate && (
                <div className="bg-white p-6 rounded-2xl shadow-soft">
                  <h2 className="text-2xl font-heading font-semibold mb-4 flex items-center space-x-2">
                    <FaClock className="text-primary" />
                    <span>Available Time Slots</span>
                  </h2>
                  {slots.length === 0 ? (
                    <p className="text-grey">No slots available for this date</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {slots.map((slot) => (
                        <button
                          key={slot._id}
                          onClick={() => setSelectedSlot(slot)}
                          disabled={slot.availableSeats === 0}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            selectedSlot?._id === slot._id
                              ? 'border-primary bg-primary/5'
                              : 'border-gray-200 hover:border-primary/50'
                          } ${slot.availableSeats === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <div className="font-semibold text-text mb-2">{slot.time}</div>
                          <div className="flex items-center space-x-2 text-sm text-grey">
                            <FaUsers />
                            <span>{slot.availableSeats} seats available</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {selectedSlot && (
                <div className="bg-white p-6 rounded-2xl shadow-soft">
                  <h2 className="text-2xl font-heading font-semibold mb-4">Session Type</h2>
                  <div className="space-y-4">
                    <label className="flex items-center space-x-3 p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-primary/50 transition-all">
                      <input
                        type="radio"
                        name="sessionType"
                        value="online"
                        checked={sessionType === 'online'}
                        onChange={(e) => setSessionType(e.target.value)}
                        className="text-primary"
                      />
                      <FaVideo className="text-primary" />
                      <span className="font-semibold">Online Session</span>
                    </label>
                    {sessionType === 'online' && (
                      <input
                        type="text"
                        value={meetingLink}
                        onChange={(e) => setMeetingLink(e.target.value)}
                        placeholder="Meeting link (will be provided by mentor)"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    )}

                    <label className="flex items-center space-x-3 p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-primary/50 transition-all">
                      <input
                        type="radio"
                        name="sessionType"
                        value="offline"
                        checked={sessionType === 'offline'}
                        onChange={(e) => setSessionType(e.target.value)}
                        className="text-primary"
                      />
                      <FaMapMarkerAlt className="text-secondary" />
                      <span className="font-semibold">Offline Session</span>
                    </label>
                    {sessionType === 'offline' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-semibold text-text mb-2">
                            Select Venue Location
                          </label>
                          <select
                            value={selectedVenue}
                            onChange={(e) => {
                              setSelectedVenue(e.target.value);
                              const venue = venues.find(v => v.key === e.target.value);
                              setVenueAddress(venue ? venue.address : '');
                            }}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                          >
                            <option value="">Select a city...</option>
                            {venues.map((venue) => (
                              <option key={venue.key} value={venue.key}>
                                {venue.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        {selectedVenue && venueAddress && (
                          <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
                            <div className="flex items-start space-x-2">
                              <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
                              <div>
                                <p className="font-semibold text-text mb-1">
                                  {venues.find(v => v.key === selectedVenue)?.name}
                                </p>
                                <p className="text-sm text-grey">{venueAddress}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Summary & Checkout */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-2xl shadow-soft sticky top-24">
                <h2 className="text-2xl font-heading font-semibold mb-4">Booking Summary</h2>
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-grey">Date</p>
                    <p className="font-semibold">
                      {selectedSlot ? format(new Date(selectedSlot.date), 'MMM dd, yyyy') : 'Not selected'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-grey">Time</p>
                    <p className="font-semibold">{selectedSlot?.time || 'Not selected'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-grey">Session Type</p>
                    <p className="font-semibold capitalize">{sessionType || 'Not selected'}</p>
                  </div>
                  {sessionType === 'offline' && selectedVenue && (
                    <div>
                      <p className="text-sm text-grey">Venue</p>
                      <p className="font-semibold text-sm">
                        {venues.find(v => v.key === selectedVenue)?.name}
                      </p>
                    </div>
                  )}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-grey">Total</span>
                      <span className="text-2xl font-bold gradient-text">₹99</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleBookSlot}
                  disabled={!selectedSlot || loading}
                  className="w-full px-6 py-4 rounded-xl gradient-primary text-white font-semibold shadow-glow hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : 'Complete Booking (Demo)'}
                </button>
                <p className="text-xs text-grey text-center mt-2">
                  💡 Demo Mode: No real payment required
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookSession;

