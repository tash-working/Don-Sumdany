import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCrown, FaBriefcase, FaChartBar, FaBuilding } from 'react-icons/fa';

const HRServicesPage = () => {
  const hrServices = [
    {
      id: 1,
      title: "Leadership Development Programs",
      icon: <FaCrown className="text-orange-primary" />,
      description: "Comprehensive leadership training for managers and executives",
      features: [
        "Executive Coaching",
        "Leadership Assessment",
        "Succession Planning",
        "360-Degree Feedback",
        "Leadership Competency Development"
      ],
      price: "Custom Pricing"
    },
    {
      id: 2,
      title: "Employee Engagement Solutions",
      icon: <FaBriefcase className="text-orange-primary" />,
      description: "Boost employee satisfaction and retention rates",
      features: [
        "Engagement Surveys",
        "Culture Transformation",
        "Team Building Programs",
        "Recognition Systems",
        "Work-Life Balance Initiatives"
      ],
      price: "Starting from ৳50,000"
    },
    {
      id: 3,
      title: "Performance Management Systems",
      icon: <FaChartBar className="text-orange-primary" />,
      description: "Optimize individual and team performance",
      features: [
        "Performance Review Systems",
        "Goal Setting Frameworks",
        "KPI Development",
        "Performance Coaching",
        "Talent Management"
      ],
      price: "Starting from ৳75,000"
    },
    {
      id: 4,
      title: "Organizational Development",
      icon: <FaBuilding className="text-orange-primary" />,
      description: "Transform your organizational structure and culture",
      features: [
        "Change Management",
        "Organizational Design",
        "Culture Assessment",
        "Process Improvement",
        "Strategic HR Planning"
      ],
      price: "Custom Pricing"
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden pt-24 md:pt-28">
        <div className="absolute inset-0 bg-radial-orange opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              HR <span className="text-orange-primary">Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
              Strategic Human Resources solutions that transform your workforce, 
              enhance organizational culture, and drive sustainable business growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-b from-dark-bg to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hrServices.map((service, index) => (
              <motion.div
                key={service.id}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-orange-primary/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-300 flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex justify-between items-center">
                  <span className="text-orange-primary font-bold text-lg">{service.price}</span>
                  <motion.button
                    className="bg-orange-primary hover:bg-orange-light text-white px-6 py-2 rounded-full font-semibold transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HRServicesPage;