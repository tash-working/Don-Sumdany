import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaRocket, 
  FaDumbbell, 
  FaBullseye, 
  FaStar, 
  FaFire, 
  FaBalanceScale 
} from 'react-icons/fa';

const RiseAboveAllPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const programFeatures = [
    {
      icon: <FaRocket className="text-orange-primary" />,
      title: "Personal Transformation",
      description: "Break through limiting beliefs and unlock your true potential"
    },
    {
      icon: <FaDumbbell className="text-orange-primary" />,
      title: "Mental Resilience",
      description: "Build unshakeable confidence and emotional strength"
    },
    {
      icon: <FaBullseye className="text-orange-primary" />,
      title: "Goal Achievement",
      description: "Master the art of setting and achieving ambitious goals"
    },
    {
      icon: <FaStar className="text-orange-primary" />,
      title: "Leadership Mindset",
      description: "Develop the mindset of successful leaders and influencers"
    },
    {
      icon: <FaFire className="text-orange-primary" />,
      title: "Peak Performance",
      description: "Optimize your performance in all areas of life"
    },
    {
      icon: <FaBalanceScale className="text-orange-primary" />,
      title: "Life Balance",
      description: "Create harmony between personal and professional success"
    }
  ];

  const modules = [
    {
      week: "Week 1-2",
      title: "Foundation of Excellence",
      topics: [
        "Understanding Your Current Reality",
        "Identifying Limiting Beliefs",
        "Creating Your Vision of Success",
        "Setting Powerful Intentions"
      ]
    },
    {
      week: "Week 3-4",
      title: "Mindset Mastery",
      topics: [
        "Growth vs Fixed Mindset",
        "Overcoming Fear and Doubt",
        "Building Unshakeable Confidence",
        "Developing Mental Toughness"
      ]
    },
    {
      week: "Week 5-6",
      title: "Goal Setting & Achievement",
      topics: [
        "SMART Goals Framework",
        "Creating Action Plans",
        "Time Management Mastery",
        "Accountability Systems"
      ]
    },
    {
      week: "Week 7-8",
      title: "Communication & Influence",
      topics: [
        "Powerful Communication Skills",
        "Building Meaningful Relationships",
        "Influence Without Authority",
        "Public Speaking Confidence"
      ]
    },
    {
      week: "Week 9-10",
      title: "Leadership & Impact",
      topics: [
        "Personal Leadership Philosophy",
        "Leading by Example",
        "Creating Positive Impact",
        "Building Your Legacy"
      ]
    },
    {
      week: "Week 11-12",
      title: "Sustaining Success",
      topics: [
        "Continuous Improvement",
        "Maintaining Momentum",
        "Creating Support Systems",
        "Planning Your Future"
      ]
    }
  ];

  const successStories = [
    {
      name: "Rashida Begum",
      before: "Struggling entrepreneur with low confidence",
      after: "Built a 50-employee company and became a motivational speaker",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      quote: "Rise Above All didn't just change my business - it transformed my entire life. I went from doubting myself to inspiring thousands."
    },
    {
      name: "Karim Hassan",
      before: "Mid-level manager feeling stuck in career",
      after: "Promoted to Director and launched his own consulting firm",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      quote: "The program gave me the tools and mindset to break through every barrier. I'm now living the life I only dreamed of."
    },
    {
      name: "Fatima Rahman",
      before: "Recent graduate with no clear direction",
      after: "Launched a successful social enterprise and won national awards",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      quote: "Don helped me discover my purpose and gave me the courage to pursue it. Now I'm making a real difference in the world."
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden pt-24 md:pt-28">
        <div className="absolute inset-0">
          <video
            className="w-full h-full object-cover opacity-30"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="https://res.cloudinary.com/dawmir745/video/upload/v1773291376/tntrl7vqjaqjp59olfzd.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-dark-bg/70" />
          <div className="absolute inset-0 bg-radial-orange" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-black text-white mb-6">
              RISE <span className="text-orange-primary">ABOVE</span> ALL
            </h1>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              The Ultimate Personal Transformation Program That Empowers You to Break Every Barrier, 
              Overcome Every Challenge, and Achieve Extraordinary Success in All Areas of Life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-orange-primary hover:bg-orange-light text-white px-10 py-4 rounded-full font-bold text-xl transition-all duration-300 shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 107, 0, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                Transform Your Life Now
              </motion.button>
              <motion.button
                className="border-2 border-white text-white hover:bg-white hover:text-dark-bg px-10 py-4 rounded-full font-bold text-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Watch Success Stories
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-20 bg-gradient-to-b from-dark-bg to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Why <span className="text-orange-primary">Rise Above All?</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto">
              This isn't just another self-help program. It's a comprehensive transformation system that has helped 
              over 10,000 individuals break through their limitations and create extraordinary lives.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programFeatures.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-orange-primary/50 transition-all duration-300 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Curriculum */}
      <section className="py-20 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              12-Week <span className="text-orange-primary">Transformation</span> Journey
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A carefully crafted curriculum that takes you from where you are to where you want to be, 
              step by step, week by week.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {modules.map((module, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-orange-primary/50 transition-all duration-300"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-orange-primary text-white px-4 py-2 rounded-full font-bold mr-4">
                    {module.week}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{module.title}</h3>
                </div>
                <ul className="space-y-3">
                  {module.topics.map((topic, topicIndex) => (
                    <li key={topicIndex} className="text-gray-300 flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-4 flex-shrink-0" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Real People, <span className="text-orange-primary">Real Results</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              These are just a few of the thousands who have transformed their lives through Rise Above All.
            </p>
          </motion.div>

          <div className="space-y-12">
            {successStories.map((story, index) => (
              <motion.div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="lg:w-1/3">
                  <div className="relative">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-64 h-64 rounded-full object-cover mx-auto border-4 border-orange-primary"
                    />
                    <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-orange-primary text-white px-6 py-2 rounded-full font-bold">
                      Success Story
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-2/3 text-center lg:text-left">
                  <h3 className="text-3xl font-bold text-white mb-4">{story.name}</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-red-900/20 p-6 rounded-lg border border-red-500/30">
                      <h4 className="text-red-400 font-semibold mb-2">BEFORE</h4>
                      <p className="text-gray-300">{story.before}</p>
                    </div>
                    <div className="bg-green-900/20 p-6 rounded-lg border border-green-500/30">
                      <h4 className="text-green-400 font-semibold mb-2">AFTER</h4>
                      <p className="text-gray-300">{story.after}</p>
                    </div>
                  </div>
                  
                  <blockquote className="text-xl text-gray-300 italic border-l-4 border-orange-primary pl-6">
                    "{story.quote}"
                  </blockquote>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Investment */}
      <section className="py-20 bg-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Your <span className="text-orange-primary">Investment</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              This is more than a program - it's an investment in your future self.
            </p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-gray-800 to-gray-900 p-12 rounded-3xl border-2 border-orange-primary/50 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="mb-8">
              <div className="text-6xl font-black text-orange-primary mb-4">৳50,000</div>
              <div className="text-xl text-gray-400 mb-6">Complete 12-Week Transformation Program</div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-2xl mx-auto">
                <div>
                  <h4 className="text-orange-primary font-semibold mb-3">What's Included:</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3" />
                      12 Weekly Live Sessions
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3" />
                      Personal Coaching Calls
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3" />
                      Exclusive Workbooks
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3" />
                      Private Community Access
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-orange-primary font-semibold mb-3">Bonus Materials:</h4>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3" />
                      Goal Setting Masterclass
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3" />
                      Confidence Building Toolkit
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3" />
                      Lifetime Program Updates
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-orange-primary rounded-full mr-3" />
                      Certificate of Completion
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-orange-primary hover:bg-orange-light text-white px-10 py-4 rounded-full font-bold text-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Enroll Now - Transform Your Life
              </motion.button>
              <motion.button
                className="border-2 border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-white px-10 py-4 rounded-full font-bold text-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Payment Plan Available
              </motion.button>
            </div>

            <p className="text-gray-400 mt-6">
              30-Day Money-Back Guarantee • Limited to 50 Participants per Cohort
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-t from-orange-primary/20 to-dark-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Your Time is <span className="text-orange-primary">NOW</span>
            </h2>
            <p className="text-2xl text-gray-300 mb-8 leading-relaxed">
              Stop waiting for the perfect moment. Stop making excuses. 
              Your extraordinary life is waiting for you to claim it.
            </p>
            <motion.button
              className="bg-orange-primary hover:bg-orange-light text-white px-12 py-5 rounded-full font-bold text-2xl transition-all duration-300 shadow-2xl"
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(255, 107, 0, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              RISE ABOVE ALL - START TODAY
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default RiseAboveAllPage;