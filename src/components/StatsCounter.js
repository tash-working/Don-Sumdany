import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { stats } from '../data/mockData';

const StatsCounter = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3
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
    <section className="py-20 bg-dark-bg relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-radial-orange opacity-30" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <motion.div
                className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-primary/20"
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: 5
                }}
                style={{
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Number */}
                <div className="text-5xl md:text-6xl font-black text-orange-primary mb-2">
                  {inView && (
                    <CountUp
                      start={0}
                      end={stat.value}
                      duration={2.5}
                      delay={index * 0.2}
                      suffix={stat.suffix}
                    />
                  )}
                </div>
                
                {/* Label */}
                <div className="text-xl font-semibold text-white uppercase tracking-wider">
                  {stat.label}
                </div>
                
                {/* Decorative Line */}
                <motion.div
                  className="w-16 h-1 bg-orange-primary mx-auto mt-4 rounded-full"
                  initial={{ width: 0 }}
                  animate={inView ? { width: 64 } : { width: 0 }}
                  transition={{ delay: index * 0.2 + 1, duration: 0.8 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Text */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Trusted by Leaders Worldwide
          </h3>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Our proven track record speaks for itself. Join thousands of individuals 
            and organizations who have transformed their potential into success.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsCounter;