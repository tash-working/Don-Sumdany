import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaStar, FaDownload, FaShoppingCart, FaBook } from 'react-icons/fa';

const BooksPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const books = [
    {
      id: 1,
      title: "Leadership Excellence: The Complete Guide",
      subtitle: "Transform Your Leadership Style and Inspire Others",
      author: "Don Sumdany",
      price: "৳1,200",
      originalPrice: "৳1,500",
      rating: 4.9,
      reviews: 247,
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=400&fit=crop",
      description: "A comprehensive guide to developing authentic leadership skills that inspire teams and drive organizational success.",
      features: [
        "12 Chapters of Proven Leadership Strategies",
        "Real-world Case Studies",
        "Practical Exercises and Assessments",
        "Digital Workbook Included",
        "Lifetime Access to Updates"
      ],
      chapters: [
        "The Foundation of Authentic Leadership",
        "Building Self-Awareness",
        "Emotional Intelligence in Leadership",
        "Communication Mastery",
        "Team Building and Motivation"
      ],
      format: ["Hardcover", "eBook", "Audiobook"]
    },
    {
      id: 2,
      title: "Rise Above All: Personal Transformation Manual",
      subtitle: "Break Every Barrier and Achieve Extraordinary Success",
      author: "Don Sumdany",
      price: "৳900",
      originalPrice: "৳1,200",
      rating: 4.8,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
      description: "Your complete roadmap to personal transformation, breaking through limitations, and creating the life you've always dreamed of.",
      features: [
        "10 Transformational Modules",
        "Step-by-Step Action Plans",
        "Mindset Shifting Techniques",
        "Goal Achievement Framework",
        "Bonus Video Content"
      ],
      chapters: [
        "Understanding Your Current Reality",
        "Breaking Limiting Beliefs",
        "Creating Your Vision",
        "Building Mental Resilience",
        "Sustaining Long-term Success"
      ],
      format: ["Paperback", "eBook"]
    },
    {
      id: 3,
      title: "Corporate Success Strategies",
      subtitle: "Building High-Performance Organizations",
      author: "Don Sumdany",
      price: "৳1,500",
      originalPrice: "৳1,800",
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=300&h=400&fit=crop",
      description: "Essential strategies for building and leading high-performance organizations in today's competitive business environment.",
      features: [
        "15 Strategic Frameworks",
        "Industry Best Practices",
        "Implementation Guides",
        "Performance Metrics Templates",
        "Executive Summary Cards"
      ],
      chapters: [
        "Organizational Excellence Framework",
        "Culture Transformation",
        "Performance Management Systems",
        "Change Leadership",
        "Sustainable Growth Strategies"
      ],
      format: ["Hardcover", "eBook"]
    },
    {
      id: 4,
      title: "Life Skills for Teenagers",
      subtitle: "Preparing the Next Generation for Success",
      author: "Don Sumdany",
      price: "৳700",
      originalPrice: "৳900",
      rating: 4.9,
      reviews: 312,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
      description: "Essential life skills every teenager needs to navigate the modern world and build a successful future.",
      features: [
        "Age-Appropriate Content",
        "Interactive Exercises",
        "Parent-Teen Discussion Guides",
        "Digital Resources",
        "Progress Tracking Tools"
      ],
      chapters: [
        "Building Self-Confidence",
        "Communication Skills",
        "Time Management",
        "Financial Literacy",
        "Career Planning"
      ],
      format: ["Paperback", "eBook"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Ahmed",
      position: "CEO, Tech Solutions Ltd",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      quote: "Don's Leadership Excellence book completely transformed how I approach leadership. The practical strategies are game-changing.",
      book: "Leadership Excellence"
    },
    {
      name: "Mohammad Rahman",
      position: "Entrepreneur",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      quote: "Rise Above All gave me the roadmap I needed to break through my limitations. Highly recommended for anyone seeking transformation.",
      book: "Rise Above All"
    },
    {
      name: "Fatima Khan",
      position: "Parent & Educator",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      quote: "The Life Skills for Teenagers book is a must-have for every parent. It's helping my daughter navigate her teenage years with confidence.",
      book: "Life Skills for Teenagers"
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden pt-24 md:pt-28">
        <div className="absolute inset-0">
          <video
            className="w-full h-full object-cover opacity-20"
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
            <div className="flex justify-center mb-6">
              <div className="bg-orange-primary/20 p-4 rounded-full border border-orange-primary/30">
                <FaBook className="text-4xl text-orange-primary" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              Our <span className="text-orange-primary">Books</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              Discover transformative books that will revolutionize your approach to leadership, 
              personal development, and success. Written by Don Sumdany, these books contain 
              decades of wisdom and proven strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-orange-primary hover:bg-orange-light text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 107, 0, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                Browse Collection
              </motion.button>
              <motion.button
                className="border-2 border-white text-white hover:bg-white hover:text-dark-bg px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Free Sample Chapter
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Books Collection */}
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
              Featured <span className="text-orange-primary">Collection</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Each book is carefully crafted to provide practical insights and actionable strategies 
              for your personal and professional growth journey.
            </p>
          </motion.div>

          <div className="space-y-16">
            {books.map((book, index) => (
              <motion.div
                key={book.id}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Book Cover */}
                <div className="lg:w-1/3">
                  <motion.div
                    className="relative group"
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full max-w-sm mx-auto rounded-2xl shadow-2xl border-4 border-orange-primary/20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-primary/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>

                {/* Book Details */}
                <div className="lg:w-2/3 space-y-6">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{book.title}</h3>
                    <p className="text-xl text-orange-primary mb-4">{book.subtitle}</p>
                    <p className="text-gray-400 text-lg mb-6">{book.description}</p>
                    
                    {/* Rating and Reviews */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`w-5 h-5 ${i < Math.floor(book.rating) ? 'text-orange-primary' : 'text-gray-600'}`}
                          />
                        ))}
                        <span className="text-white font-semibold ml-2">{book.rating}</span>
                      </div>
                      <span className="text-gray-400">({book.reviews} reviews)</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-3xl font-bold text-orange-primary">{book.price}</span>
                      <span className="text-xl text-gray-500 line-through">{book.originalPrice}</span>
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Save {Math.round(((parseInt(book.originalPrice.replace('৳', '')) - parseInt(book.price.replace('৳', ''))) / parseInt(book.originalPrice.replace('৳', ''))) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-lg font-semibold text-orange-primary mb-3">What's Included</h4>
                      <ul className="space-y-2">
                        {book.features.map((feature, idx) => (
                          <li key={idx} className="text-gray-300 flex items-center">
                            <div className="w-2 h-2 bg-orange-primary rounded-full mr-3 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-semibold text-orange-primary mb-3">Key Chapters</h4>
                      <ul className="space-y-2">
                        {book.chapters.slice(0, 5).map((chapter, idx) => (
                          <li key={idx} className="text-gray-300 flex items-center">
                            <div className="w-2 h-2 bg-orange-primary rounded-full mr-3 flex-shrink-0" />
                            {chapter}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Format Options */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-gray-400 mr-2">Available in:</span>
                    {book.format.map((format, idx) => (
                      <span key={idx} className="bg-gray-800 text-orange-primary px-3 py-1 rounded-full text-sm border border-orange-primary/30">
                        {format}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.button
                      className="bg-orange-primary hover:bg-orange-light text-white px-8 py-3 rounded-full font-bold transition-all duration-300 flex items-center justify-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaShoppingCart className="mr-2" />
                      Buy Now
                    </motion.button>
                    <motion.button
                      className="border-2 border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-white px-8 py-3 rounded-full font-bold transition-all duration-300 flex items-center justify-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaDownload className="mr-2" />
                      Free Sample
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
              Reader <span className="text-orange-primary">Reviews</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              See what our readers are saying about their transformation journey with our books.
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
                    <p className="text-gray-500 text-xs">Reader of "{testimonial.book}"</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                <div className="flex text-orange-primary mt-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="w-4 h-4" />
                  ))}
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
              Start Your <span className="text-orange-primary">Transformation</span> Today
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Don't wait for the perfect moment. Your journey to extraordinary success starts with the first page.
            </p>
            <motion.button
              className="bg-orange-primary hover:bg-orange-light text-white px-12 py-5 rounded-full font-bold text-2xl transition-all duration-300 shadow-2xl"
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(255, 107, 0, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Shop All Books
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BooksPage;