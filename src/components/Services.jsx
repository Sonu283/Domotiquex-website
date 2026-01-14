import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaCode, 
  FaMobile, 
  FaCloud, 
  FaCogs, 
  FaShieldAlt, 
  FaChartLine 
} from 'react-icons/fa';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: FaCode,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks and best practices for optimal performance.',
      features: ['React.js', 'Node.js', 'Full-Stack'],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FaMobile,
      title: 'Mobile Apps',
      description: 'Cross-platform mobile applications that deliver seamless user experiences.',
      features: ['React Native', 'iOS', 'Android'],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: FaCloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions for modern businesses.',
      features: ['AWS', 'Azure', 'DevOps'],
      gradient: 'from-primary-500 to-blue-600',
    },
    {
      icon: FaCogs,
      title: 'Automation',
      description: 'Intelligent automation platforms that streamline your business operations.',
      features: ['Workflows', 'Integration', 'AI/ML'],
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: FaShieldAlt,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets.',
      features: ['Audits', 'Compliance', 'Protection'],
      gradient: 'from-secondary-500 to-teal-500',
    },
    {
      icon: FaChartLine,
      title: 'Consulting',
      description: 'Strategic technology consulting to help you make informed decisions.',
      features: ['Strategy', 'Planning', 'Execution'],
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-300" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-[100px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">
            Our Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold text-white">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-400">
            Comprehensive technology solutions designed to help your business thrive in the digital age
          </p>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass-card h-full p-8 transition-all duration-300 hover:border-primary-500/30 overflow-hidden">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="text-white text-2xl" />
                </div>
                
                {/* Content */}
                <h3 className="relative text-xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                  {service.title}
                </h3>
                <p className="relative text-gray-400 mb-6 text-sm leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features */}
                <div className="relative flex flex-wrap gap-2">
                  {service.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs bg-white/5 text-gray-300 rounded-full border border-white/10"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Arrow */}
                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${service.gradient} flex items-center justify-center`}>
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <a href="#contact" className="btn-primary inline-flex items-center gap-2">
            Discuss Your Project
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
