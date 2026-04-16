import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-3xl font-black tracking-tighter text-white">
                USN<span className="text-orange-500">.</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium sports nutrition for elite athletes and fitness enthusiasts. 
              Engineered for performance, transparency, and results.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500 transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/shop" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Shop All</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Categories</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Fitness Events</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Our Story</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Contact Us</Link></li>
              <li><Link to="/shipping" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Shipping Policy</Link></li>
              <li><Link to="/returns" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Returns & Refunds</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-orange-500 mt-1 shrink-0" />
                <span className="text-gray-400 text-sm">Building No 6 (third floar ), Avtar Enclave, Paschim Vihar, New Delhi - 110063 </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-orange-500 shrink-0" />
                <span className="text-gray-400 text-sm">+91 9211955529</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-orange-500 shrink-0" />
                <span className="text-gray-400 text-sm">support@unitednutrition.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} United Sports Nutrition. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link to="/privacy" className="text-gray-500 hover:text-white text-xs">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-500 hover:text-white text-xs">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
