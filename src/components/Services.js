import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { services } from '../data/mockData';
import { FaBuilding, FaRocket, FaBriefcase, FaStar } from 'react-icons/fa';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-dark-bg to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Our <span className="text-orange-primary">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive solutions designed to unlock potential and drive transformation 
            across individuals, teams, and organizations.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 ? 'lg:col-span-2 lg:row-span-2' : 
                index === 1 ? 'lg:col-span-2' : 
                'lg:col-span-1'
              }`}
              whileHover={{ 
                scale: 1.02,
                rotateX: 2,
                rotateY: 2
              }}
              style={{
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="relative h-full min-h-[300px] bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-orange-primary/50 transition-all duration-500 rounded-2xl overflow-hidden">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/50 to-transparent" />
                
                {/* Content */}
                <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                  {/* Icon */}
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 text-orange-primary">
                    {service.title === "Corporate Training" && <FaBuilding />}
                    {service.title === "Rise Above All" && <FaRocket />}
                    {service.title === "HR Services" && <FaBriefcase />}
                    {service.title === "Teenage Life Skill Academy" && <FaStar />}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-orange-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-400 mb-6 flex-grow">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {service.features.slice(0, index === 0 ? 4 : 2).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-300">
                        <div className="w-2 h-2 bg-orange-primary rounded-full mr-3 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <Link to={
                    service.title === "Corporate Training" ? "/training" :
                    service.title === "Rise Above All" ? "/rise-above-all" :
                    service.title === "Teenage Life Skill Academy" ? "/teenage-academy" :
                    service.title === "HR Services" ? "/hr-services" :
                    "/training"
                  }>
                    <motion.button
                      className="w-full bg-orange-primary/20 hover:bg-orange-primary text-white py-3 rounded-lg font-semibold transition-all duration-300 border border-orange-primary/30 hover:border-orange-primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Learn More
                    </motion.button>
                  </Link>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-orange-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <Link to="/training">
            <motion.button
              className="bg-orange-primary hover:bg-orange-light text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 107, 0, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Explore All Programs
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;