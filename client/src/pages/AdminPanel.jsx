import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  FaUsers,
  FaCalendarCheck,
  FaRupeeSign,
  FaUser,
  FaChartLine,
  FaEdit,
  FaTrash,
  FaPlus,
  FaSearch,
  FaTimes,
  FaClock,
  FaMapMarkerAlt,
  FaVideo,
  FaCheckCircle,
  FaTimesCircle,
} from 'react-icons/fa';

const AdminPanel = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [slots, setSlots] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Modal states
  const [showUserModal, setShowUserModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showSlotModal, setShowSlotModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteType, setDeleteType] = useState('');
  const [deleteId, setDeleteId] = useState('');
  
  // Form states
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    role: 'client',
    password: '',
  });
  const [bookingForm, setBookingForm] = useState({
    date: '',
    time: '',
    sessionType: 'online',
    venue: '',
    meetingLink: '',
    paymentStatus: 'pending',
    amount: 99,
  });
  const [slotForm, setSlotForm] = useState({
    date: '',
    time: '',
    limit: 15,
    sessionType: 'online',
    venue: '',
    meetingLink: '',
    isActive: true,
    mentorId: '',
  });
  
  // Search and filter
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  useEffect(() => {
    if (user?.role !== 'admin') {
      toast.error('Access denied');
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersRes, bookingsRes, slotsRes, statsRes] = await Promise.all([
        api.get('/users'),
        api.get('/bookings/all'),
        api.get('/slots/all'),
        api.get('/users/stats'),
      ]);
      setUsers(usersRes.data.users);
      setBookings(bookingsRes.data.bookings);
      setSlots(slotsRes.data.slots);
      setStats(statsRes.data.stats);
    } catch (error) {
      toast.error('Failed to fetch data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // User operations
  const handleCreateUser = () => {
    setEditingItem(null);
    setUserForm({
      name: '',
      email: '',
      phone: '',
      city: '',
      role: 'client',
      password: '',
    });
    setShowUserModal(true);
  };

  const handleEditUser = (userData) => {
    setEditingItem(userData._id);
    setUserForm({
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '',
      city: userData.city || '',
      role: userData.role,
      password: '',
    });
    setShowUserModal(true);
  };

  const handleSaveUser = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await api.put(`/users/${editingItem}`, userForm);
        toast.success('User updated successfully');
      } else {
        await api.post('/users', userForm);
        toast.success('User created successfully');
      }
      setShowUserModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save user');
    }
  };

  const handleDeleteUser = (userId) => {
    setDeleteType('user');
    setDeleteId(userId);
    setShowDeleteModal(true);
  };

  // Booking operations
  const handleEditBooking = (booking) => {
    setEditingItem(booking._id);
    setBookingForm({
      date: format(new Date(booking.date), 'yyyy-MM-dd'),
      time: booking.time,
      sessionType: booking.sessionType,
      venue: booking.venue || '',
      meetingLink: booking.meetingLink || '',
      paymentStatus: booking.paymentStatus,
      amount: booking.amount,
    });
    setShowBookingModal(true);
  };

  const handleSaveBooking = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/bookings/${editingItem}`, bookingForm);
      toast.success('Booking updated successfully');
      setShowBookingModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save booking');
    }
  };

  const handleDeleteBooking = (bookingId) => {
    setDeleteType('booking');
    setDeleteId(bookingId);
    setShowDeleteModal(true);
  };

  // Slot operations
  const handleCreateSlot = () => {
    setEditingItem(null);
    setSlotForm({
      date: '',
      time: '',
      limit: 15,
      sessionType: 'online',
      venue: '',
      meetingLink: '',
      isActive: true,
      mentorId: '',
    });
    setShowSlotModal(true);
  };

  const handleEditSlot = (slot) => {
    setEditingItem(slot._id);
    setSlotForm({
      date: format(new Date(slot.date), 'yyyy-MM-dd'),
      time: slot.time,
      limit: slot.limit,
      sessionType: slot.sessionType,
      venue: slot.venue || '',
      meetingLink: slot.meetingLink || '',
      isActive: slot.isActive,
      mentorId: slot.mentorId?._id || slot.mentorId || '',
    });
    setShowSlotModal(true);
  };

  const handleSaveSlot = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await api.put(`/slots/${editingItem}`, slotForm);
        toast.success('Slot updated successfully');
      } else {
        await api.post('/slots', slotForm);
        toast.success('Slot created successfully');
      }
      setShowSlotModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save slot');
    }
  };

  const handleDeleteSlot = (slotId) => {
    setDeleteType('slot');
    setDeleteId(slotId);
    setShowDeleteModal(true);
  };

  // Delete confirmation
  const confirmDelete = async () => {
    try {
      if (deleteType === 'user') {
        await api.delete(`/users/${deleteId}`);
        toast.success('User deleted successfully');
      } else if (deleteType === 'booking') {
        await api.delete(`/bookings/${deleteId}`);
        toast.success('Booking deleted successfully');
      } else if (deleteType === 'slot') {
        await api.delete(`/slots/${deleteId}`);
        toast.success('Slot deleted successfully');
      }
      setShowDeleteModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete');
    }
  };

  // Filter functions
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (user.phone && user.phone.includes(searchTerm));
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const filteredBookings = bookings.filter((booking) => {
    const userName = booking.userId?.name?.toLowerCase() || '';
    const userEmail = booking.userId?.email?.toLowerCase() || '';
    return userName.includes(searchTerm.toLowerCase()) || userEmail.includes(searchTerm.toLowerCase());
  });

  const filteredSlots = slots.filter((slot) => {
    const mentorName = slot.mentorId?.name?.toLowerCase() || '';
    return mentorName.includes(searchTerm.toLowerCase());
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-2">
              Admin Dashboard
            </h1>
            <p className="text-grey">Manage all system data - users, bookings, and slots</p>
          </motion.div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-4 mb-8 border-b">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-grey hover:text-primary'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'users'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-grey hover:text-primary'
              }`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'bookings'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-grey hover:text-primary'
              }`}
            >
              Bookings
            </button>
            <button
              onClick={() => setActiveTab('slots')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'slots'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-grey hover:text-primary'
              }`}
            >
              Slots
            </button>
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && stats && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-6 rounded-2xl shadow-soft"
                >
                  <div className="flex items-center justify-between mb-2">
                    <FaUsers className="text-primary text-2xl" />
                    <FaChartLine className="text-grey" />
                  </div>
                  <p className="text-grey mb-2">Total Users</p>
                  <p className="text-3xl font-bold gradient-text">{stats.totalUsers}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white p-6 rounded-2xl shadow-soft"
                >
                  <div className="flex items-center justify-between mb-2">
                    <FaUser className="text-secondary text-2xl" />
                    <FaChartLine className="text-grey" />
                  </div>
                  <p className="text-grey mb-2">Total Clients</p>
                  <p className="text-3xl font-bold text-secondary">{stats.totalClients}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white p-6 rounded-2xl shadow-soft"
                >
                  <div className="flex items-center justify-between mb-2">
                    <FaCalendarCheck className="text-accent text-2xl" />
                    <FaChartLine className="text-grey" />
                  </div>
                  <p className="text-grey mb-2">Total Bookings</p>
                  <p className="text-3xl font-bold text-accent">{stats.totalBookings}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white p-6 rounded-2xl shadow-soft"
                >
                  <div className="flex items-center justify-between mb-2">
                    <FaRupeeSign className="text-primary text-2xl" />
                    <FaChartLine className="text-grey" />
                  </div>
                  <p className="text-grey mb-2">Total Revenue</p>
                  <p className="text-3xl font-bold gradient-text">₹{stats.totalRevenue}</p>
                </motion.div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-4">
                <div className="flex flex-1 gap-4 items-center">
                  <div className="relative flex-1 max-w-md">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-grey" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <select
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="all">All Roles</option>
                    <option value="client">Clients</option>
                    <option value="mentor">Mentors</option>
                    <option value="admin">Admins</option>
                  </select>
                </div>
                <button
                  onClick={handleCreateUser}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                  <FaPlus /> Add User
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-background">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-text">Name</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-text">Email</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-text">Phone</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-text">City</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-text">Role</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-text">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {filteredUsers.map((userItem) => (
                        <tr key={userItem._id} className="hover:bg-background transition-colors">
                          <td className="px-6 py-4 text-sm text-text font-medium">{userItem.name}</td>
                          <td className="px-6 py-4 text-sm text-grey">{userItem.email}</td>
                          <td className="px-6 py-4 text-sm text-grey">{userItem.phone || 'N/A'}</td>
                          <td className="px-6 py-4 text-sm text-grey">{userItem.city || 'N/A'}</td>
                          <td className="px-6 py-4 text-sm">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                userItem.role === 'admin'
                                  ? 'bg-primary/10 text-primary'
                                  : userItem.role === 'mentor'
                                  ? 'bg-secondary/10 text-secondary'
                                  : 'bg-accent/10 text-accent'
                              }`}
                            >
                              {userItem.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditUser(userItem)}
                                className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                                title="Edit"
                              >
                                <FaEdit />
                              </button>
                              {userItem.role !== 'admin' && (
                                <button
                                  onClick={() => handleDeleteUser(userItem._id)}
                                  className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                                  title="Delete"
                                >
                                  <FaTrash />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div className="space-y-4">
              <div className="flex gap-4 items-center mb-4">
                <div className="relative flex-1 max-w-md">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-grey" />
                  <input
                    type="text"
                    placeholder="Search bookings..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {filteredBookings.map((booking) => (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-2xl shadow-soft"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 flex-1">
                        <div>
                          <p className="text-sm text-grey mb-1">Client</p>
                          <p className="font-semibold text-text">{booking.userId?.name}</p>
                          <p className="text-sm text-grey">{booking.userId?.email}</p>
                          <p className="text-xs text-grey mt-1">{booking.userId?.phone}</p>
                        </div>
                        <div>
                          <p className="text-sm text-grey mb-1">Date & Time</p>
                          <p className="font-semibold text-text">
                            {format(new Date(booking.date), 'MMM dd, yyyy')}
                          </p>
                          <p className="text-sm text-grey flex items-center gap-1">
                            <FaClock className="text-xs" /> {booking.time}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-grey mb-1">Session Type</p>
                          <p className="font-semibold text-text capitalize flex items-center gap-2">
                            {booking.sessionType === 'online' ? (
                              <FaVideo className="text-primary" />
                            ) : (
                              <FaMapMarkerAlt className="text-secondary" />
                            )}
                            {booking.sessionType}
                          </p>
                          {booking.sessionType === 'offline' && booking.venue && (
                            <p className="text-sm text-grey mt-1">{booking.venue}</p>
                          )}
                          {booking.sessionType === 'online' && booking.meetingLink && (
                            <p className="text-sm text-grey mt-1 truncate">{booking.meetingLink}</p>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-grey mb-1">Payment</p>
                          <p className="font-semibold text-text">₹{booking.amount}</p>
                          <span
                            className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 w-fit mt-1 ${
                              booking.paymentStatus === 'completed'
                                ? 'bg-secondary/10 text-secondary'
                                : booking.paymentStatus === 'pending'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {booking.paymentStatus === 'completed' ? (
                              <FaCheckCircle />
                            ) : (
                              <FaTimesCircle />
                            )}
                            {booking.paymentStatus}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm text-grey mb-1">Mentor</p>
                          <p className="font-semibold text-text">{booking.mentorId?.name || 'N/A'}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => handleEditBooking(booking)}
                          className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        {booking.paymentStatus !== 'completed' && (
                          <button
                            onClick={() => handleDeleteBooking(booking._id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                            title="Delete"
                          >
                            <FaTrash />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Slots Tab */}
          {activeTab === 'slots' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-4">
                <div className="relative flex-1 max-w-md">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-grey" />
                  <input
                    type="text"
                    placeholder="Search slots by mentor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button
                  onClick={handleCreateSlot}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                  <FaPlus /> Create Slot
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSlots.map((slot) => (
                  <motion.div
                    key={slot._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-2xl shadow-soft"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-semibold text-text text-lg">
                          {format(new Date(slot.date), 'MMM dd, yyyy')}
                        </p>
                        <p className="text-sm text-grey flex items-center gap-1 mt-1">
                          <FaClock className="text-xs" /> {slot.time}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditSlot(slot)}
                          className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteSlot(slot._id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-grey">Mentor:</span>
                        <span className="text-sm font-semibold text-text">{slot.mentorId?.name || 'N/A'}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-grey">Type:</span>
                        <span className="text-sm font-semibold text-text capitalize">{slot.sessionType}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-grey">Capacity:</span>
                        <span className="text-sm font-semibold text-text">
                          {slot.bookedCount}/{slot.limit}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-grey">Status:</span>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            slot.isActive
                              ? 'bg-secondary/10 text-secondary'
                              : 'bg-grey/10 text-grey'
                          }`}
                        >
                          {slot.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* User Modal */}
      {showUserModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-text">
                {editingItem ? 'Edit User' : 'Create User'}
              </h2>
              <button
                onClick={() => setShowUserModal(false)}
                className="text-grey hover:text-text"
              >
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleSaveUser} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Phone</label>
                <input
                  type="tel"
                  value={userForm.phone}
                  onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">City</label>
                <input
                  type="text"
                  value={userForm.city}
                  onChange={(e) => setUserForm({ ...userForm, city: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Role</label>
                <select
                  value={userForm.role}
                  onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="client">Client</option>
                  <option value="mentor">Mentor</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">
                  {editingItem ? 'New Password (leave blank to keep current)' : 'Password'}
                </label>
                <input
                  type="password"
                  required={!editingItem}
                  value={userForm.password}
                  onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowUserModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {editingItem ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-text">Edit Booking</h2>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-grey hover:text-text"
              >
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleSaveBooking} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={bookingForm.date}
                  onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Time</label>
                <input
                  type="time"
                  required
                  value={bookingForm.time}
                  onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Session Type</label>
                <select
                  value={bookingForm.sessionType}
                  onChange={(e) => setBookingForm({ ...bookingForm, sessionType: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
              {bookingForm.sessionType === 'offline' && (
                <div>
                  <label className="block text-sm font-semibold text-text mb-1">Venue</label>
                  <input
                    type="text"
                    value={bookingForm.venue}
                    onChange={(e) => setBookingForm({ ...bookingForm, venue: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}
              {bookingForm.sessionType === 'online' && (
                <div>
                  <label className="block text-sm font-semibold text-text mb-1">Meeting Link</label>
                  <input
                    type="url"
                    value={bookingForm.meetingLink}
                    onChange={(e) => setBookingForm({ ...bookingForm, meetingLink: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Payment Status</label>
                <select
                  value={bookingForm.paymentStatus}
                  onChange={(e) => setBookingForm({ ...bookingForm, paymentStatus: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Amount</label>
                <input
                  type="number"
                  required
                  value={bookingForm.amount}
                  onChange={(e) => setBookingForm({ ...bookingForm, amount: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Update
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Slot Modal */}
      {showSlotModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-text">
                {editingItem ? 'Edit Slot' : 'Create Slot'}
              </h2>
              <button
                onClick={() => setShowSlotModal(false)}
                className="text-grey hover:text-text"
              >
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleSaveSlot} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={slotForm.date}
                  onChange={(e) => setSlotForm({ ...slotForm, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Time</label>
                <input
                  type="time"
                  required
                  value={slotForm.time}
                  onChange={(e) => setSlotForm({ ...slotForm, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Mentor</label>
                <select
                  value={slotForm.mentorId}
                  onChange={(e) => setSlotForm({ ...slotForm, mentorId: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required={!editingItem}
                >
                  <option value="">Select Mentor</option>
                  {users
                    .filter((u) => u.role === 'mentor' || u.role === 'admin')
                    .map((mentor) => (
                      <option key={mentor._id} value={mentor._id}>
                        {mentor.name} ({mentor.email})
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Limit</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="15"
                  value={slotForm.limit}
                  onChange={(e) => setSlotForm({ ...slotForm, limit: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-text mb-1">Session Type</label>
                <select
                  value={slotForm.sessionType}
                  onChange={(e) => setSlotForm({ ...slotForm, sessionType: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="online">Online</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
              {slotForm.sessionType === 'offline' && (
                <div>
                  <label className="block text-sm font-semibold text-text mb-1">Venue</label>
                  <input
                    type="text"
                    value={slotForm.venue}
                    onChange={(e) => setSlotForm({ ...slotForm, venue: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}
              {slotForm.sessionType === 'online' && (
                <div>
                  <label className="block text-sm font-semibold text-text mb-1">Meeting Link</label>
                  <input
                    type="url"
                    value={slotForm.meetingLink}
                    onChange={(e) => setSlotForm({ ...slotForm, meetingLink: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={slotForm.isActive}
                  onChange={(e) => setSlotForm({ ...slotForm, isActive: e.target.checked })}
                  className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="isActive" className="text-sm font-semibold text-text">
                  Active
                </label>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowSlotModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {editingItem ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold text-text mb-4">Confirm Delete</h2>
            <p className="text-grey mb-6">
              Are you sure you want to delete this {deleteType}? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default AdminPanel;
