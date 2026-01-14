import React from 'react';
import { motion } from 'framer-motion';
import DomotiquexLogo from '../assets/logo/domotiquexLogo.png';
import DomotiquexLogoEnd from '../assets/logo/domotiquexLogoEnd.png';

const Preloader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark-300"
    >
      <div className="relative">
        {/* Animated Logo */}
        <motion.div
          animate={{
            rotateY: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-20 h-20 relative preserve-3d"
        >
          {/* <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
            D
          </div> */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
            <img src={DomotiquexLogo} alt="Domotiquex Logo" className="w-16 h-16 object-contain" />
          </div>
        </motion.div>
        
        {/* Orbiting Dots */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-primary-400 rounded-full"
            style={{ top: '50%', left: '50%' }}
            animate={{
              x: [0, Math.cos(i * 2.094) * 50, 0],
              y: [0, Math.sin(i * 2.094) * 50, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-2xl font-poppins font-bold gradient-text"
      >
        {/* DOMOTIQUEX */}
        <img src={DomotiquexLogoEnd} alt="Domotiquex Logo End" className="h-12 object-contain inline-block" />
      </motion.p>
      
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="mt-4 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
      />
    </motion.div>
  );
};

export default Preloader;
