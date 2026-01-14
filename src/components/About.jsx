import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaLightbulb, FaRocket, FaUsers, FaAward } from 'react-icons/fa';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: FaLightbulb,
      title: 'Innovation',
      description: 'Continuously pushing boundaries with emerging technologies',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: FaRocket,
      title: 'Performance',
      description: 'Delivering high-performance solutions that scale',
      color: 'from-primary-500 to-blue-500',
    },
    {
      icon: FaUsers,
      title: 'Customer Focus',
      description: 'Building solutions centered around user needs',
      color: 'from-secondary-500 to-emerald-500',
    },
    {
      icon: FaAward,
      title: 'Quality',
      description: 'Maintaining excellence in every line of code',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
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
            About Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold text-white">
            Who We <span className="gradient-text">Are</span>
          </h2>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Transforming Ideas into{' '}
              <span className="text-primary-400">Digital Reality</span>
            </h3>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                <strong className="text-white">Domotiquex Technologies Private Limited</strong> is 
                an innovative technology-driven company focused on building smart, scalable, and 
                future-ready digital solutions.
              </p>
              <p>
                We specialize in delivering reliable software systems, intelligent automation 
                platforms, and modern web-based applications tailored to real-world needs.
              </p>
              <p>
                Our mission is to simplify technology through innovation, efficiency, and 
                user-centric design. By combining strong engineering principles with emerging 
                technologies, we empower individuals and businesses with smart, secure, and 
                cost-effective solutions.
              </p>
            </div>

            {/* Vision & Mission */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="glass-card p-6">
                <h4 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary-400 rounded-full" />
                  Our Vision
                </h4>
                <p className="text-sm text-gray-400">
                  To become a trusted technology partner delivering intelligent solutions 
                  through innovation and excellence.
                </p>
              </div>
              <div className="glass-card p-6">
                <h4 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-secondary-400 rounded-full" />
                  Our Mission
                </h4>
                <p className="text-sm text-gray-400">
                  To develop scalable and secure technology solutions with a focus on 
                  performance and reliability.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Values */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card p-6 group cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="text-white text-2xl" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-gray-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
