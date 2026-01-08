import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-text">Contact</h4>
            <ul className="space-y-2 text-grey text-sm">
              <li>Phone: +91 1234567890</li>
              <li>Email: help@viticare.com</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-text">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-grey hover:text-primary transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-grey hover:text-primary transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-grey hover:text-primary transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-grey hover:text-primary transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Logo and Links */}
          <div>
            <h3 className="text-xl font-heading font-bold text-text mb-4">VitiCare</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-grey hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link to="/about" className="text-grey hover:text-primary transition-colors text-sm">About</Link></li>
              <li><Link to="/book" className="text-grey hover:text-primary transition-colors text-sm">Book Session</Link></li>
              <li><Link to="/contact" className="text-grey hover:text-primary transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-semibold mb-4 text-text">Support</h4>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-grey hover:text-primary transition-colors text-sm">Help Center</Link></li>
              <li><a href="#" className="text-grey hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-grey hover:text-primary transition-colors text-sm">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center text-grey text-sm">
          <p>&copy; 2024 VitiCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

