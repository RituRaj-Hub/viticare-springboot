import { motion } from 'framer-motion';
import { FaHeart, FaHandsHelping, FaUsers, FaLightbulb } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
  const values = [
    {
      icon: <FaHeart className="w-8 h-8" />,
      title: 'Compassion',
      description: 'We understand your journey and provide unwavering emotional support.',
    },
    {
      icon: <FaHandsHelping className="w-8 h-8" />,
      title: 'Support',
      description: 'A safe space where you can express yourself without judgment.',
    },
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: 'Community',
      description: 'Connect with others who truly understand what you\'re going through.',
    },
    {
      icon: <FaLightbulb className="w-8 h-8" />,
      title: 'Empowerment',
      description: 'Build confidence and reclaim your sense of self-worth.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-text mb-6">
              About <span className="gradient-text">VitiCare</span>
            </h1>
            <p className="text-xl text-grey">
              A platform dedicated to supporting Vitiligo patients on their healing journey, 
              providing emotional support, confidence building, and a safe community space.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-grey mb-4">
                VitiCare was born from a deep understanding of the emotional challenges 
                that come with Vitiligo. We recognize that beyond the physical aspects, 
                there's a profound need for emotional support, understanding, and community.
              </p>
              <p className="text-lg text-grey mb-4">
                Our mission is to create a safe, supportive space where individuals can 
                express their feelings, connect with others who understand their journey, 
                and access expert guidance from our award-winning mentor.
              </p>
              <p className="text-lg text-grey">
                We believe that healing is not just about acceptance, but about empowerment, 
                confidence, and reclaiming your sense of self-worth.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent/30 rounded-full blur-3xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800"
                  alt="Support"
                  className="rounded-2xl shadow-soft w-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-4">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-soft hover:shadow-glow transition-shadow text-center"
              >
                <div className="text-primary mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-heading font-semibold mb-3">{value.title}</h3>
                <p className="text-grey">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-text mb-8 text-center">
              Why VitiCare Exists
            </h2>
            <div className="space-y-6 text-lg text-grey">
              <p>
                Living with Vitiligo can be emotionally challenging. Many individuals feel 
                isolated, hesitant, and struggle with self-confidence. The journey to self-acceptance 
                and emotional healing requires support, understanding, and expert guidance.
              </p>
              <p>
                VitiCare was created to bridge this gap. We provide:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>A safe, judgment-free space for emotional expression</li>
                <li>Expert guidance from our TEDx Speaker and award-winning mentor</li>
                <li>Small group sessions (10-15 people) for personalized attention</li>
                <li>Flexible online and offline options to suit your comfort level</li>
                <li>An affordable, accessible platform at just ₹99 per session</li>
                <li>A supportive community of individuals who understand your journey</li>
              </ul>
              <p>
                We believe that everyone deserves to feel confident, supported, and empowered. 
                VitiCare is here to help you on that journey.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

