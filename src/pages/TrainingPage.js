import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBullseye, FaTrophy, FaSync, FaChartLine } from 'react-icons/fa';

const TrainingPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const trainingPrograms = [
    {
      id: 1,
      title: "Leadership Excellence Program",
      duration: "3 Months",
      format: "Hybrid (Online + In-Person)",
      price: "৳25,000",
      image: "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=600&h=400&fit=crop",
      description: "Transform your leadership capabilities with our comprehensive program designed for emerging and established leaders.",
      modules: [
        "Authentic Leadership Principles",
        "Emotional Intelligence Mastery",
        "Strategic Decision Making",
        "Team Building & Motivation",
        "Communication Excellence",
        "Change Management"
      ],
      outcomes: [
        "Develop authentic leadership style",
        "Enhance team performance by 40%",
        "Master conflict resolution",
        "Build high-performing teams",
        "Create organizational impact"
      ]
    },
    {
      id: 2,
      title: "Corporate Communication Mastery",
      duration: "6 Weeks",
      format: "Online Live Sessions",
      price: "৳15,000",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop",
      description: "Master the art of professional communication in corporate environments.",
      modules: [
        "Executive Presentation Skills",
        "Cross-Cultural Communication",
        "Digital Communication Strategies",
        "Negotiation Techniques",
        "Public Speaking Mastery",
        "Written Communication Excellence"
      ],
      outcomes: [
        "Deliver compelling presentations",
        "Navigate difficult conversations",
        "Build professional relationships",
        "Influence without authority",
        "Communicate with confidence"
      ]
    },
    {
      id: 3,
      title: "Team Performance Optimization",
      duration: "2 Months",
      format: "Workshop + Coaching",
      price: "৳20,000",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      description: "Unlock your team's potential and create a high-performance culture.",
      modules: [
        "Team Dynamics Assessment",
        "Performance Management Systems",
        "Motivation & Engagement Strategies",
        "Collaborative Problem Solving",
        "Goal Setting & Achievement",
        "Continuous Improvement Culture"
      ],
      outcomes: [
        "Increase team productivity by 35%",
        "Reduce employee turnover",
        "Improve team collaboration",
        "Create accountability systems",
        "Build winning team culture"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Ahmed",
      position: "Senior Manager, Grameenphone",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      quote: "Don's training program completely transformed my leadership approach. I've seen a 50% improvement in my team's performance and engagement levels."
    },
    {
      name: "Mohammad Rahman",
      position: "Director, BRAC Bank",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      quote: "The communication mastery program gave me the confidence to lead board presentations and negotiate complex deals successfully."
    },
    {
      name: "Fatima Khan",
      position: "HR Head, Square Pharmaceuticals",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      quote: "Our entire management team went through Don's training. The ROI has been incredible - better leadership, improved culture, and higher productivity."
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
              Corporate <span className="text-orange-primary">Training</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Transform your organization with world-class training programs designed to unlock human potential, 
              enhance leadership capabilities, and drive sustainable business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-orange-primary hover:bg-orange-light text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Programs
              </motion.button>
              <motion.button
                className="border-2 border-white text-white hover:bg-white hover:text-dark-bg px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Consultation
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Our Training */}
      <section className="py-20 bg-gradient-to-b from-dark-bg to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Why Choose <span className="text-orange-primary">Our Training</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Our training programs are designed based on 15+ years of experience and proven methodologies 
              that have transformed thousands of professionals across Bangladesh and beyond.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <FaBullseye className="text-orange-primary" />,
                title: "Results-Driven",
                description: "Measurable outcomes with 90% participant satisfaction rate"
              },
              {
                icon: <FaTrophy className="text-orange-primary" />,
                title: "Expert Facilitators",
                description: "Learn from industry leaders with real-world experience"
              },
              {
                icon: <FaSync className="text-orange-primary" />,
                title: "Practical Application",
                description: "Hands-on learning with immediate workplace implementation"
              },
              {
                icon: <FaChartLine className="text-orange-primary" />,
                title: "Continuous Support",
                description: "Ongoing coaching and mentorship beyond the program"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 hover:border-orange-primary/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-20 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Our <span className="text-orange-primary">Programs</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Choose from our comprehensive range of training programs designed to meet your specific needs and goals.
            </p>
          </motion.div>

          <div className="space-y-12">
            {trainingPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* Image */}
                <div className="lg:w-1/2">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-80 object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <span className="bg-orange-primary text-white px-4 py-2 rounded-full text-sm font-bold">
                        {program.duration}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2 space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-4">{program.title}</h3>
                    <p className="text-gray-400 text-lg mb-6">{program.description}</p>
                    
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="bg-gray-800 px-4 py-2 rounded-lg">
                        <span className="text-orange-primary font-semibold">Format: </span>
                        <span className="text-white">{program.format}</span>
                      </div>
                      <div className="bg-gray-800 px-4 py-2 rounded-lg">
                        <span className="text-orange-primary font-semibold">Investment: </span>
                        <span className="text-white">{program.price}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-orange-primary mb-3">Key Modules</h4>
                      <ul className="space-y-2">
                        {program.modules.slice(0, 4).map((module, idx) => (
                          <li key={idx} className="text-gray-300 flex items-center">
                            <div className="w-2 h-2 bg-orange-primary rounded-full mr-3 flex-shrink-0" />
                            {module}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-orange-primary mb-3">Learning Outcomes</h4>
                      <ul className="space-y-2">
                        {program.outcomes.slice(0, 4).map((outcome, idx) => (
                          <li key={idx} className="text-gray-300 flex items-center">
                            <div className="w-2 h-2 bg-orange-primary rounded-full mr-3 flex-shrink-0" />
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <motion.button
                    className="bg-orange-primary hover:bg-orange-light text-white px-8 py-3 rounded-full font-bold transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More & Enroll
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Success <span className="text-orange-primary">Stories</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Hear from leaders who have transformed their careers and organizations through our training programs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-orange-primary/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="text-white font-semibold">{testimonial.name}</h4>
                    <p className="text-orange-primary text-sm">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                <div className="flex text-orange-primary mt-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Transform Your <span className="text-orange-primary">Organization?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of professionals who have elevated their careers through our training programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-orange-primary hover:bg-orange-light text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Free Consultation
              </motion.button>
              <motion.button
                className="border-2 border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Program Brochure
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TrainingPage;