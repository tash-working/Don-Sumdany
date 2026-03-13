import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BlogPostModal = ({ isOpen, onClose, post }) => {
  if (!post) return null;

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  // Use the content from the post data
  const fullContent = post.content;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] glassmorphic rounded-2xl shadow-2xl overflow-hidden"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="relative h-64 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/50 to-transparent" />
              
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white hover:text-orange-primary transition-colors duration-200 bg-black/50 rounded-full p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Title and Meta */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-orange-primary/20 text-orange-primary px-3 py-1 rounded-full text-sm font-medium border border-orange-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {post.title}
                </h1>
                <div className="flex items-center text-gray-300">
                  <div className="w-10 h-10 bg-orange-primary rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">DS</span>
                  </div>
                  <div>
                    <p className="font-medium">{post.author}</p>
                    <p className="text-sm text-gray-400">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })} • {post.readTime}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              <div className="prose prose-invert prose-orange max-w-none">
                {fullContent.split('\n').map((line, index) => {
                  if (line.trim() === '') return <br key={index} />;
                  
                  if (line.startsWith('# ')) {
                    return (
                      <h1 key={index} className="text-3xl font-bold text-white mt-8 mb-6 text-orange-primary">
                        {line.replace('# ', '')}
                      </h1>
                    );
                  }
                  
                  if (line.startsWith('## ')) {
                    return (
                      <h2 key={index} className="text-2xl font-bold text-white mt-8 mb-4 text-orange-primary">
                        {line.replace('## ', '')}
                      </h2>
                    );
                  }
                  
                  if (line.startsWith('### ')) {
                    return (
                      <h3 key={index} className="text-xl font-semibold text-white mt-6 mb-3">
                        {line.replace('### ', '')}
                      </h3>
                    );
                  }
                  
                  if (line.startsWith('- **') && line.includes('**:')) {
                    const parts = line.split('**');
                    return (
                      <li key={index} className="text-gray-300 mb-2 ml-4 list-disc">
                        <strong className="text-orange-primary">
                          {parts[1]}:
                        </strong>
                        {parts[2] || ''}
                      </li>
                    );
                  }
                  
                  if (line.startsWith('- ')) {
                    return (
                      <li key={index} className="text-gray-300 mb-2 ml-4 list-disc">
                        {line.replace('- ', '')}
                      </li>
                    );
                  }
                  
                  if (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**')) {
                    return (
                      <p key={index} className="text-orange-primary italic text-center mt-6 mb-4 p-4 bg-orange-primary/10 rounded-lg border border-orange-primary/30">
                        {line.replace(/^\*/, '').replace(/\*$/, '')}
                      </p>
                    );
                  }
                  
                  // Handle bold text
                  if (line.includes('**')) {
                    const parts = line.split('**');
                    return (
                      <p key={index} className="text-gray-300 mb-4 leading-relaxed">
                        {parts.map((part, partIndex) => 
                          partIndex % 2 === 1 ? 
                            <strong key={partIndex} className="text-white font-semibold">{part}</strong> : 
                            part
                        )}
                      </p>
                    );
                  }
                  
                  return (
                    <p key={index} className="text-gray-300 mb-4 leading-relaxed">
                      {line}
                    </p>
                  );
                })}
              </div>

              {/* Call to Action */}
              <div className="mt-8 p-6 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-lg border border-orange-primary/30">
                <h3 className="text-xl font-bold text-white mb-3">Ready to Transform Your Leadership?</h3>
                <p className="text-gray-300 mb-4">
                  Join our upcoming leadership programs and take your skills to the next level.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.button
                    className="bg-orange-primary hover:bg-orange-light text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Programs
                  </motion.button>
                  <motion.button
                    className="border border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Contact Don
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BlogPostModal;