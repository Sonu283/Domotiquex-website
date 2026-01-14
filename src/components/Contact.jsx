// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { 
//   FaEnvelope, 
//   FaPhone, 
//   FaLinkedin, 
//   FaMapMarkerAlt,
//   FaPaperPlane 
// } from 'react-icons/fa';


// const Contact = () => {
//   const [ref, inView] = useInView({
//     triggerOnce: true,
//     threshold: 0.1,
//   });

//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: '',
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState(null);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
    
//     // Simulate form submission
//     await new Promise(resolve => setTimeout(resolve, 2000));
    
//     setSubmitStatus('success');
//     setIsSubmitting(false);
//     setFormData({ name: '', email: '', subject: '', message: '' });
    
//     setTimeout(() => setSubmitStatus(null), 5000);
//   };

//   const contactInfo = [
//     {
//       icon: FaEnvelope,
//       label: 'Email',
//       value: 'Admin@domotiquex.com',
//       href: 'mailto:Admin@domotiquex.com',
//       gradient: 'from-primary-500 to-blue-500',
//     },
//     {
//       icon: FaPhone,
//       label: 'Phone',
//       value: '+91 7863852353',
//       href: 'tel:+917863852353',
//       gradient: 'from-secondary-500 to-teal-500',
//     },
//     {
//       icon: FaLinkedin,
//       label: 'LinkedIn',
//       value: 'Domotiquex Technologies',
//       href: 'https://www.linkedin.com/company/domotiquex-technologies/',
//       gradient: 'from-[#0077B5] to-blue-600',
//     },
//     {
//       icon: FaMapMarkerAlt,
//       label: 'Location',
//       value: 'India',
//       href: '#',
//       gradient: 'from-orange-500 to-red-500',
//     },
//   ];

//   return (
//     <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
//       {/* Background */}
//       <div className="absolute inset-0 bg-dark-300" />
//       <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px]" />
//       <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary-500/10 rounded-full blur-[120px]" />
      
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
//         {/* Section Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">
//             Contact Us
//           </span>
//           <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold text-white">
//             Get In <span className="gradient-text">Touch</span>
//           </h2>
//           <p className="mt-4 max-w-2xl mx-auto text-gray-400">
//             Ready to start your project? Reach out to us and let's build something amazing together.
//           </p>
//           <div className="mt-4 w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full" />
//         </motion.div>

//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
//           {/* Contact Info */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.6, delay: 0.2 }}
//           >
//             <h3 className="text-2xl font-bold text-white mb-6">
//               Let's Start a Conversation
//             </h3>
//             <p className="text-gray-400 mb-8 leading-relaxed">
//               Whether you have a question, want to discuss a project, or just want to say hello, 
//               we'd love to hear from you. Our team is always ready to help.
//             </p>

//             <div className="space-y-4">
//               {contactInfo.map((item, index) => (
//                 <motion.a
//                   key={index}
//                   href={item.href}
//                   target={item.href.startsWith('http') ? '_blank' : '_self'}
//                   rel="noopener noreferrer"
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={inView ? { opacity: 1, x: 0 } : {}}
//                   transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
//                   whileHover={{ x: 10 }}
//                   className="flex items-center gap-4 p-4 glass-card group hover:border-primary-500/30 transition-all duration-300"
//                 >
//                   <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
//                     <item.icon className="text-white text-lg" />
//                   </div>
//                   <div>
//                     <p className="text-sm text-gray-500">{item.label}</p>
//                     <p className="text-white font-medium group-hover:text-primary-400 transition-colors">
//                       {item.value}
//                     </p>
//                   </div>
//                 </motion.a>
//               ))}
//             </div>

//             {/* Social Links */}
//             <div className="mt-8 pt-8 border-t border-white/10">
//               <p className="text-sm text-gray-500 mb-4">Follow us on social media</p>
//               <div className="flex gap-3">
//                 <motion.a
//                   href="https://www.linkedin.com/company/domotiquex-technologies/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0077B5] transition-all duration-300"
//                 >
//                   <FaLinkedin size={20} />
//                 </motion.a>
//               </div>
//             </div>
//           </motion.div>

//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.6, delay: 0.4 }}
//           >
//             <form onSubmit={handleSubmit} className="glass-card p-8">
//               <div className="space-y-6">
//                 {/* Name & Email */}
//                 <div className="grid sm:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-2">
//                       Your Name
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
//                       placeholder="John Doe"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
//                       placeholder="john@example.com"
//                     />
//                   </div>
//                 </div>

//                 {/* Subject */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Subject
//                   </label>
//                   <input
//                     type="text"
//                     name="subject"
//                     value={formData.subject}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
//                     placeholder="Project Inquiry"
//                   />
//                 </div>

//                 {/* Message */}
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Message
//                   </label>
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     rows={5}
//                     className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors resize-none"
//                     placeholder="Tell us about your project..."
//                   />
//                 </div>

//                 {/* Submit Button */}
//                 <motion.button
//                   type="submit"
//                   disabled={isSubmitting}
//                   whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
//                   whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
//                   className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {isSubmitting ? (
//                     <>
//                       <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
//                         <circle 
//                           className="opacity-25" 
//                           cx="12" 
//                           cy="12" 
//                           r="10" 
//                           stroke="currentColor" 
//                           strokeWidth="4" 
//                           fill="none" 
//                         />
//                         <path 
//                           className="opacity-75" 
//                           fill="currentColor" 
//                           d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" 
//                         />
//                       </svg>
//                       Sending...
//                     </>
//                   ) : (
//                     <>
//                       <FaPaperPlane />
//                       Send Message
//                     </>
//                   )}
//                 </motion.button>

//                 {/* Success Message */}
//                 {submitStatus === 'success' && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="p-4 bg-secondary-500/20 border border-secondary-500/30 rounded-xl text-secondary-400 text-center"
//                   >
//                     ✓ Message sent successfully! We'll get back to you soon.
//                   </motion.div>
//                 )}
//               </div>
//             </form>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaEnvelope, 
  FaPhone, 
  FaLinkedin, 
  FaMapMarkerAlt,
  FaRocket,
  FaUsers,
  FaAward,
  FaClock
} from 'react-icons/fa';


const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'Admin@domotiquex.com',
      href: 'mailto:Admin@domotiquex.com',
      gradient: 'from-primary-500 to-blue-500',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 7863852353',
      href: 'tel:+917863852353',
      gradient: 'from-secondary-500 to-teal-500',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'Domotiquex Technologies',
      href: 'https://www.linkedin.com/company/domotiquex-technologies/',
      gradient: 'from-[#0077B5] to-blue-600',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'India',
      href: '#',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  const highlights = [
    {
      icon: FaRocket,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising quality',
      gradient: 'from-primary-500 to-blue-500',
    },
    {
      icon: FaUsers,
      title: 'Expert Team',
      description: 'Skilled professionals dedicated to your success',
      gradient: 'from-secondary-500 to-teal-500',
    },
    {
      icon: FaAward,
      title: 'Quality Assured',
      description: 'Industry-leading standards in every project',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: FaClock,
      title: '24/7 Support',
      description: 'Always available when you need us most',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-300" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary-500/10 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary-400 text-sm font-semibold tracking-wider uppercase">
            Contact Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold text-white">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-400">
            Ready to start your project? Reach out to us and let's build something amazing together.
          </p>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Let's Start a Conversation
            </h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Whether you have a question, want to discuss a project, or just want to say hello, 
              we'd love to hear from you. Our team is always ready to help.
            </p>

            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 glass-card group hover:border-primary-500/30 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className="text-white text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="text-white font-medium group-hover:text-primary-400 transition-colors">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-sm text-gray-500 mb-4">Follow us on social media</p>
              <div className="flex gap-3">
                <motion.a
                  href="https://www.linkedin.com/company/domotiquex-technologies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0077B5] transition-all duration-300"
                >
                  <FaLinkedin size={20} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Why Choose Us */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                Why Choose Us
              </h3>
              <p className="text-gray-400 mb-8">
                We deliver excellence through innovation, expertise, and unwavering commitment to your success.
              </p>

              <div className="space-y-6">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300 group"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="text-white text-lg" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-gray-400 text-center mb-4">
                  Ready to transform your ideas into reality?
                </p>
                <motion.a
                  href="mailto:Admin@domotiquex.com"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <FaEnvelope />
                  Start Your Project
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;