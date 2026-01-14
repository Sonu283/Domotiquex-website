import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Team = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const leadership = [
    {
      name: 'Satwik Kishore',
      role: 'Founder & Chair Manager',
      description: 'Leads the company\'s vision, strategic planning, and technical direction with expertise in technology and system architecture.',
      email: 'satwikkishore6953@gmail.com',
      linkedin: 'https://www.linkedin.com/in/satwik-kishore-805722265/',
      gradient: 'from-primary-500 to-blue-600',
      initials: 'SK',
    },
    {
      name: 'Neeharika Joshi',
      role: 'Co-Founder & CEO',
      description: 'Oversees company operations, business strategy, and organizational leadership, driving growth and value-driven solutions.',
      email: 'joshineeharika981@gmail.com',
      linkedin: 'https://www.linkedin.com/in/neeharika-joshi-44aa65269/',
      gradient: 'from-purple-500 to-pink-500',
      initials: 'NJ',
    },
  ];

  const developers = [
    {
      name: 'Shubham Pandit',
      role: 'Backend Developer & API Developer',
      description: 'Responsible for backend development and API architecture, building secure server-side logic and robust integrations.',
      email: 'panditshubham283@gmail.com',
      linkedin: 'https://www.linkedin.com/in/shubham-pandit-a53a64269/',
      gradient: 'from-secondary-500 to-teal-500',
      initials: 'SP',
    },
    {
      name: 'Sonu Pandit',
      role: 'Frontend Developer & API Developer',
      description: 'Specializes in frontend development and API integration, creating intuitive interfaces and responsive designs.',
      email: 'sonupandit2083@gmail.com',
      linkedin: 'https://www.linkedin.com/in/sonu-pandit-432a67269/',
      gradient: 'from-orange-500 to-red-500',
      initials: 'SP',
    },
  ];

  const TeamCard = ({ member, index, isLeadership }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -10 }}
      className={`group ${isLeadership ? 'lg:col-span-1' : ''}`}
    >
      <div className="glass-card h-full p-8 text-center transition-all duration-300 hover:border-primary-500/30 relative overflow-hidden">
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
        
        {/* Avatar */}
        <div className="relative mb-6 inline-block">
          <div className={`w-28 h-28 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300`}>
            <span className="text-white text-3xl font-bold">{member.initials}</span>
          </div>
          <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center border-4 border-dark-200`}>
            <span className="text-white text-xs">✓</span>
          </div>
        </div>
        
        {/* Info */}
        <h3 className="relative text-xl font-semibold text-white mb-1 group-hover:text-primary-400 transition-colors">
          {member.name}
        </h3>
        <p className={`relative text-sm font-medium bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mb-4`}>
          {member.role}
        </p>
        <p className="relative text-gray-400 text-sm mb-6 leading-relaxed">
          {member.description}
        </p>
        
        {/* Social Links */}
        <div className="relative flex items-center justify-center gap-3">
          <motion.a
            href={`mailto:${member.email}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary-500 transition-all duration-300"
            title={member.email}
          >
            <FaEnvelope size={16} />
          </motion.a>
          <motion.a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0077B5] transition-all duration-300"
            title="LinkedIn Profile"
          >
            <FaLinkedin size={16} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="team" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-200" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">
            Our Team
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold text-white">
            Meet the <span className="gradient-text">Experts</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-400">
            A passionate team of innovators dedicated to delivering exceptional digital solutions
          </p>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full" />
        </motion.div>

        {/* Leadership */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-lg font-semibold text-primary-400 mb-8 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-primary-500" />
            Leadership
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {leadership.map((member, index) => (
              <TeamCard key={member.name} member={member} index={index} isLeadership={true} />
            ))}
          </div>
        </div>

        {/* Development Team */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg font-semibold text-secondary-400 mb-8 flex items-center gap-3"
          >
            <span className="w-8 h-px bg-secondary-500" />
            Development Team
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {developers.map((member, index) => (
              <TeamCard key={member.name} member={member} index={index + 2} isLeadership={false} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
