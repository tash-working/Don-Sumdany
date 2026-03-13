import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { FaBook, FaTshirt, FaBlog, FaTrophy } from 'react-icons/fa';

const Resources = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const resources = [
    {
      id: 1,
      title: "Our Books",
      description: "Transformative books that will change your perspective on leadership and personal development.",
      icon: <FaBook className="text-orange-primary" />,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
      link: "/books",
      features: [
        "Leadership Excellence Guide",
        "Personal Transformation Manual",
        "Corporate Success Strategies",
        "Life Skills for Teenagers"
      ]
    },
    {
      id: 2,
      title: "Merchandise",
      description: "Inspire yourself and others with our premium collection of motivational merchandise.",
      icon: <FaTshirt className="text-orange-primary" />,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
      link: "/merchandise",
      features: [
        "Motivational T-Shirts",
        "Leadership Journals",
        "Inspirational Mugs",
        "Success Planners"
      ]
    },
    {
      id: 3,
      title: "Blog & Insights",
      description: "Latest articles, tips, and insights to help you on your leadership journey.",
      icon: <FaBlog className="text-orange-primary" />,
      image: "https://images.unsplash.com/photo-1486312338219-ce68e2c6b7d3?w=400&h=300&fit=crop",
      link: "#blog",
      features: [
        "Leadership Articles",
        "Personal Development Tips",
        "Success Stories",
        "Industry Insights"
      ]
    },
    {
      id: 4,
      title: "Success Stories",
      description: "Real transformations from our clients and program participants.",
      icon: <FaTrophy className="text-orange-primary" />,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
      link: "/success-stories",
      features: [
        "Client Testimonials",
        "Transformation Stories",
        "Case Studies",
        "Achievement Gallery"
      ]
    }
  ];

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
    <section id="resources" className="py-20 bg-gradient-to-b from-gray-900 to-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Our <span className="text-orange-primary">Resources</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explore our comprehensive collection of books, merchandise, insights, and success stories 
            designed to support your continuous growth and development journey.
          </p>
        </motion.div>

        {/* Resources Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-orange-primary/50 transition-all duration-500"
              whileHover={{ 
                scale: 1.02,
                rotateX: 2,
                rotateY: 2
              }}
              style={{
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Background Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                
                {/* Icon */}
                <div className="absolute top-4 left-4">
                  <div className="bg-dark-bg/90 p-3 rounded-full border border-orange-primary/30">
                    <div className="text-2xl">{resource.icon}</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-primary transition-colors duration-300">
                  {resource.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                  {resource.description}
                </p>
                
                {/* Features */}
                <div className="space-y-2 mb-6">
                  {resource.features.slice(0, 3).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-xs text-gray-300">
                      <div className="w-1.5 h-1.5 bg-orange-primary rounded-full mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                {/* CTA Button */}
                {resource.link.startsWith('/') ? (
                  <Link to={resource.link}>
                    <motion.button
                      className="w-full bg-orange-primary/20 hover:bg-orange-primary text-white py-2 rounded-lg font-semibold text-sm transition-all duration-300 border border-orange-primary/30 hover:border-orange-primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Explore
                    </motion.button>
                  </Link>
                ) : (
                  <motion.a
                    href={resource.link}
                    className="block w-full bg-orange-primary/20 hover:bg-orange-primary text-white py-2 rounded-lg font-semibold text-sm transition-all duration-300 border border-orange-primary/30 hover:border-orange-primary text-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Explore
                  </motion.a>
                )}
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-orange-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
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
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Can't find what you're looking for? Get in touch with us and we'll help you find the perfect resource for your needs.
          </p>
          <motion.button
            className="bg-orange-primary hover:bg-orange-light text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 107, 0, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Resources;