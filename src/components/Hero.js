import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ onWatchStoryClick }) => {
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: "easeOut"
      }
    })
  };

  const words = ["INSPIRING", "PEOPLE", "TO", "TAKE", "A", "LEAD", "IN", "THEIR", "LIVES."];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="https://res.cloudinary.com/dawmir745/video/upload/v1773291376/tntrl7vqjaqjp59olfzd.mp4" type="video/mp4" />
          {/* Fallback image if video fails to load */}
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1559223607-a43c990c692c?w=1920&h=1080&fit=crop')`
            }}
          />
        </video>
        <div className="absolute inset-0 bg-dark-bg/70" />
        <div className="absolute inset-0 bg-radial-orange" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Main Heading with Staggered Animation */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4">
            {words.map((word, index) => (
              <motion.span
                key={index}
                custom={index}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight"
                style={{
                  textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                }}
              >
                {word === "LEAD" ? (
                  <span className="text-orange-primary">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Subtitle */}
        <motion.p
          className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          Empowering individuals and organizations through transformative facilitation, 
          consultancy, and leadership development programs.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 sm:mb-20 px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          <motion.button
            onClick={() => {
              const servicesSection = document.getElementById('services');
              if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="w-full sm:w-auto bg-orange-primary hover:bg-orange-light text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 107, 0, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Our Programs
          </motion.button>
          
          <motion.button
            onClick={onWatchStoryClick}
            className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-dark-bg px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Watch Our Story
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          onClick={() => {
            const statsSection = document.querySelector('#services') || document.querySelector('section:nth-of-type(2)');
            if (statsSection) {
              statsSection.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center hover:border-orange-primary transition-colors duration-300"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-3 bg-orange-primary rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          <p className="text-white text-xs mt-2 opacity-70 hover:opacity-100 transition-opacity duration-300">
            Scroll Down
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;