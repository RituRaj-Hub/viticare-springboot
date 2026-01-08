import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaUsers, FaCalendarCheck, FaShieldAlt, FaAward, FaMapMarkerAlt, FaHandsHelping, FaLightbulb, FaCheckCircle } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EditorialSection from '../components/EditorialSection';
import nishaBhagatImage from '../assets/Nisha Bhagat.jpeg';

const Home = () => {
  // Feature icons for the row (matching reference - 4 items with one highlighted)
  const featureIcons = [
    {
      icon: <FaHeart className="w-6 h-6" />,
      title: 'Emotional Healing',
      highlighted: false,
    },
    {
      icon: <FaUsers className="w-6 h-6" />,
      title: 'Connect with Others',
      highlighted: true, // This one gets orange underline
    },
    {
      icon: <FaCalendarCheck className="w-6 h-6" />,
      title: 'Flexible Sessions',
      highlighted: false,
    },
    {
      icon: <FaShieldAlt className="w-6 h-6" />,
      title: 'Safe Space',
      highlighted: false,
    },
  ];

  // Gallery images for new section
  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80',
      title: 'Healing Session',
      description: 'Group support and connection',
    },
    {
      url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
      title: 'Community Support',
      description: 'Building confidence together',
    },
    {
      url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80',
      title: 'Expert Guidance',
      description: 'Award-winning mentor sessions',
    },
    {
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
      title: 'Safe Environment',
      description: 'Judgment-free healing space',
    },
    {
      url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=80',
      title: 'Emotional Growth',
      description: 'Personal transformation journey',
    },
    {
      url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
      title: 'Community Connection',
      description: 'Supporting each other',
    },
  ];

  // Stories/Profiles section (keeping existing testimonials)
  const stories = [
    {
      name: 'Priya Sharma',
      text: 'VitiCare gave me the confidence I needed. The sessions are incredibly supportive.',
      city: 'Mumbai',
    },
    {
      name: 'Rahul Kumar',
      text: 'Finally, a place where I feel understood. The mentor is amazing!',
      city: 'Delhi',
    },
    {
      name: 'Anjali Patel',
      text: 'The healing sessions have transformed my perspective. Highly recommended!',
      city: 'Bangalore',
    },
  ];

  // Stats section (keeping existing VitiCare numbers)
  const stats = [
    { number: '10-15', label: 'People per Session' },
    { number: '₹99', label: 'Per Session' },
    { number: '100%', label: 'Safe Space' },
    { number: 'Award-Winning', label: 'Mentor' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section - Matching Reference Layout */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Headline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-text leading-tight">
                You're Not Alone.
                <br />
                <span className="text-primary">We're Here to Help You Heal.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-grey leading-relaxed max-w-2xl">
                Join our supportive community and healing sessions with our expert mentor. 
                Take the first step towards confidence, emotional healing, and self-acceptance.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-semibold text-lg rounded-lg hover:bg-primary/90 transition-colors shadow-lg"
                >
                  Book Session – ₹99
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary font-semibold text-lg rounded-lg border-2 border-primary hover:bg-primary/5 transition-colors"
                >
                  Join Community
                </Link>
              </div>

              {/* Small stat indicator */}
              <div className="text-sm text-grey">
                <span className="font-semibold text-text">10-15 people per session</span> • Small, intimate groups for personalized attention
              </div>
            </motion.div>

            {/* Right Side - Large Portrait Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                {/* Decorative map/background element */}
                <div className="absolute inset-0 bg-secondary/10 rounded-3xl transform rotate-3"></div>
                <div className="absolute inset-0 bg-primary/5 rounded-3xl transform -rotate-3"></div>
                
                {/* Main Image */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={nishaBhagatImage}
                    alt="Nisha Bhagat - Award-Winning Mentor & TEDx Speaker"
                    className="w-full h-[600px] object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Small stat badge on image */}
                <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
                  <p className="text-sm font-semibold text-text">Award-Winning Mentor</p>
                  <p className="text-xs text-grey">TEDx Speaker</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Icons Row - Matching Reference with Highlight */}
      <section className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-2">
            {featureIcons.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center flex-1 min-w-[140px]"
              >
                <div className={`mb-2 ${feature.highlighted ? 'text-primary' : 'text-text'}`}>
                  {feature.icon}
                </div>
                <h3 className={`text-sm font-medium text-text relative inline-block ${feature.highlighted ? 'pb-1.5' : ''}`}>
                  {feature.title}
                  {feature.highlighted && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"></span>
                  )}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Collage + Content Section - Enhanced Matching Reference */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image Collage with Overlay Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-3">
                  <div className="relative rounded-lg overflow-hidden shadow-md h-40 group">
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80"
                      alt="Healing session"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="relative rounded-lg overflow-hidden shadow-md h-52 group">
                    <img
                      src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80"
                      alt="Support group"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                </div>
                <div className="space-y-3 pt-8">
                  <div className="relative rounded-lg overflow-hidden shadow-md h-52 group">
                    <img
                      src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&q=80"
                      alt="Community"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="relative rounded-lg overflow-hidden shadow-md h-40 group">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                      alt="Connection"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                </div>
              </div>
              
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
            </motion.div>

            {/* Right - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-block mb-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                <span className="text-xs font-semibold text-primary">Our Impact</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-text leading-tight">
                What have we done with your help?
              </h2>
              <p className="text-lg text-grey leading-relaxed">
                Our comprehensive sessions are thoughtfully designed to provide all the support, 
                guidance, and tools you need for your healing journey. Join hundreds of others 
                who have found confidence, emotional healing, and community connection.
              </p>
              <p className="text-base text-grey leading-relaxed">
                Through our award-winning mentor's guidance and the power of community support, 
                we've created a safe space where transformation happens every day.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary font-semibold rounded border-2 border-primary hover:bg-primary/5 transition-colors"
                >
                  About Us
                </Link>
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white font-semibold rounded hover:bg-primary/90 transition-colors"
                >
                  Book Session – ₹99
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stories/Profiles Section - Matching Reference */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">
              Learn the stories of those we've already helped
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="h-64 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-primary/30 flex items-center justify-center">
                    <FaUsers className="w-16 h-16 text-primary" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-bold text-text mb-2">{story.name}</h3>
                  <p className="text-grey mb-4 leading-relaxed">"{story.text}"</p>
                  <p className="text-sm text-grey">{story.city}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Impact Section - Matching Reference */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">
              We are always where others need help.
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-grey">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Map visualization placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-64 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <FaMapMarkerAlt className="w-16 h-16 text-primary/30" />
            </div>
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
              <p className="text-sm font-semibold text-text">Sessions Available</p>
              <p className="text-xs text-grey">Online & Offline</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* New Gallery Section - Impact Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">
              Our Impact in Action
            </h2>
            <p className="text-lg text-grey max-w-2xl mx-auto">
              See how our healing sessions transform lives and build stronger communities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-heading font-bold text-lg mb-2">{image.title}</h3>
                    <p className="text-white/90 text-sm">{image.description}</p>
                  </div>
                </div>
                
                {/* Default Title (visible when not hovering) */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-sm group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="text-text font-heading font-semibold text-sm">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center mt-12"
          >
            <Link
              to="/about"
              className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors"
            >
              View More Stories
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner - Matching Reference */}
      <section className="py-20 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-secondary text-white rounded-2xl p-12 text-center relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full -ml-24 -mb-24"></div>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Join our action! Everyone can help.
              </h2>
              <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
                Ready to begin your transformation? Start your healing journey today with our supportive community.
              </p>
              <Link
                to="/book"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-secondary font-semibold text-lg rounded-lg hover:bg-white/90 transition-colors shadow-lg"
              >
                Book Session – ₹99
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* New Editorial Section - Annual Report Style */}
      <EditorialSection />

      <Footer />
    </div>
  );
};

export default Home;
