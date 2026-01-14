import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaLinkedin, 
  FaEnvelope, 
  FaPhone, 
  FaHeart,
  FaArrowUp 
} from 'react-icons/fa';
import DomotiquexLogo from '../assets/logo/domotiquexLogo.png';
import DomotiquexLogoEnd from '../assets/logo/domotiquexLogoEnd.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Web Development',
    'Mobile Apps',
    'Cloud Solutions',
    'Automation',
    'Consulting',
  ];

  const teamMembers = [
    { name: 'Satwik Kishore', linkedin: 'https://www.linkedin.com/in/satwik-kishore-805722265/' },
    { name: 'Neeharika Joshi', linkedin: 'https://www.linkedin.com/in/neeharika-joshi-44aa65269/' },
    { name: 'Shubham Pandit', linkedin: 'https://www.linkedin.com/in/shubham-pandit-a53a64269/' },
    { name: 'Sonu Pandit', linkedin: 'https://www.linkedin.com/in/sonu-pandit-432a67269/' },
  ];

  return (
    <footer className="relative bg-dark-200 border-t border-white/10">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <img src={DomotiquexLogo} alt="Domotiquex Logo" className="w-10 h-10 object-contain" />
              </div>
              <div>
                <img src={DomotiquexLogoEnd} alt="Domotiquex Logo End" className="h-8 object-contain" />
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Building smart, scalable, and future-ready digital solutions. 
              Empowering businesses through innovation and technology.
            </p>
            <div className="flex items-center gap-3">
              <motion.a
                href="https://www.linkedin.com/company/domotiquex-technologies/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0077B5] transition-all duration-300"
              >
                <FaLinkedin size={18} />
              </motion.a>
              <motion.a
                href="mailto:Admin@domotiquex.com"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary-500 transition-all duration-300"
              >
                <FaEnvelope size={18} />
              </motion.a>
              <motion.a
                href="tel:+917863852353"
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-secondary-500 transition-all duration-300"
              >
                <FaPhone size={18} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary-400 rounded-full" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-primary-400 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary-400 rounded-full" />
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-gray-400 text-sm flex items-center gap-2 group cursor-default">
                    <span className="w-1 h-1 bg-gray-600 rounded-full group-hover:bg-secondary-400 transition-colors" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Team */}
          <div>
            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-400 rounded-full" />
              Our Team
            </h4>
            <ul className="space-y-3">
              {teamMembers.map((member) => (
                <li key={member.name}>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <FaLinkedin className="text-xs opacity-50 group-hover:opacity-100" />
                    {member.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <a 
              href="mailto:Admin@domotiquex.com" 
              className="flex items-center gap-2 hover:text-primary-400 transition-colors"
            >
              <FaEnvelope size={14} />
              Admin@domotiquex.com
            </a>
            <span className="hidden sm:block text-gray-600">|</span>
            <a 
              href="tel:+917863852353" 
              className="flex items-center gap-2 hover:text-primary-400 transition-colors"
            >
              <FaPhone size={14} />
              +91 7863852353
            </a>
            <span className="hidden sm:block text-gray-600">|</span>
            <a 
              href="https://www.linkedin.com/company/domotiquex-technologies/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary-400 transition-colors"
            >
              <FaLinkedin size={14} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center sm:text-left">
              © {currentYear} Domotiquex Technologies Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              Made with <FaHeart className="text-red-500 animate-pulse" /> in India
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-shadow z-50"
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  );
};

export default Footer;
