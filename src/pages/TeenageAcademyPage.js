import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBullseye, FaDumbbell, FaStar, FaRocket } from 'react-icons/fa';

const TeenageAcademyPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const academyPrograms = [
    {
      id: 1,
      title: "Leadership Foundations",
      ageGroup: "13-15 years",
      duration: "8 Weeks",
      price: "৳8,000",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop",
      description: "Build confidence, communication skills, and leadership mindset for young teens.",
      skills: [
        "Self-Confidence Building",
        "Public Speaking Basics",
        "Team Collaboration",
        "Goal Setting",
        "Time Management",
        "Emotional Intelligence"
      ]
    },
    {
      id: 2,
      title: "Future Leaders Program",
      ageGroup: "16-18 years",
      duration: "12 Weeks",
      price: "৳12,000",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop",
      description: "Advanced leadership training for high school students preparing for college and career.",
      skills: [
        "Advanced Leadership Skills",
        "Career Planning",
        "University Preparation",
        "Entrepreneurship Basics",
        "Financial Literacy",
        "Social Impact Projects"
      ]
    },
    {
      id: 3,
      title: "Life Skills Mastery",
      ageGroup: "13-18 years",
      duration: "6 Weeks",
      price: "৳6,000",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
      description: "Essential life skills every teenager needs for success in the modern world.",
      skills: [
        "Critical Thinking",
        "Problem Solving",
        "Digital Literacy",
        "Health & Wellness",
        "Relationship Skills",
        "Stress Management"
      ]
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
              Teenage Life Skill <span className="text-orange-primary">Academy</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8">
              Empowering the next generation with essential life skills, leadership capabilities, 
              and the confidence to create their own extraordinary future.
            </p>
          </motion.div>
        </div>
      </section>
      {/* Why Teenage Academy */}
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
              Why <span className="text-orange-primary">Teenage Academy?</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              The teenage years are crucial for personal development. Our academy provides the foundation 
              young people need to thrive in an ever-changing world.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <FaBullseye className="text-orange-primary" />,
                title: "Future-Ready Skills",
                description: "Prepare teenagers for the challenges and opportunities of tomorrow"
              },
              {
                icon: <FaDumbbell className="text-orange-primary" />,
                title: "Confidence Building",
                description: "Develop unshakeable self-confidence and positive self-image"
              },
              {
                icon: <FaStar className="text-orange-primary" />,
                title: "Leadership Development",
                description: "Nurture natural leadership abilities and social responsibility"
              },
              {
                icon: <FaRocket className="text-orange-primary" />,
                title: "Career Preparation",
                description: "Guide students toward successful academic and career paths"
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

      {/* Programs */}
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
              Carefully designed programs that cater to different age groups and developmental stages.
            </p>
          </motion.div>

          <div className="space-y-12">
            {academyPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="lg:w-1/2">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-80 object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                    <div className="absolute bottom-6 left-6 flex gap-3">
                      <span className="bg-orange-primary text-white px-4 py-2 rounded-full text-sm font-bold">
                        {program.ageGroup}
                      </span>
                      <span className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-bold">
                        {program.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2 space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-4">{program.title}</h3>
                    <p className="text-gray-400 text-lg mb-6">{program.description}</p>
                    
                    <div className="bg-gray-800 px-4 py-2 rounded-lg inline-block mb-6">
                      <span className="text-orange-primary font-semibold">Investment: </span>
                      <span className="text-white text-xl font-bold">{program.price}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-orange-primary mb-4">Skills Developed</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {program.skills.map((skill, idx) => (
                        <div key={idx} className="text-gray-300 flex items-center">
                          <div className="w-2 h-2 bg-orange-primary rounded-full mr-3 flex-shrink-0" />
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    className="bg-orange-primary hover:bg-orange-light text-white px-8 py-3 rounded-full font-bold transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Enroll Your Teen
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-t from-orange-primary/20 to-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Invest in Your Teen's <span className="text-orange-primary">Future</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Give your teenager the skills, confidence, and mindset they need to succeed in life.
            </p>
            <motion.button
              className="bg-orange-primary hover:bg-orange-light text-white px-10 py-4 rounded-full font-bold text-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Enroll Your Teen Today
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TeenageAcademyPage;