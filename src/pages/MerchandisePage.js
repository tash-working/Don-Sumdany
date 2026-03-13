import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaTshirt, FaShoppingCart, FaStar, FaFilter } from 'react-icons/fa';

const MerchandisePage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'apparel', name: 'Apparel' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'stationery', name: 'Stationery' },
    { id: 'home', name: 'Home & Office' }
  ];

  const products = [
    {
      id: 1,
      name: "Leadership Excellence T-Shirt",
      category: "apparel",
      price: "৳800",
      originalPrice: "৳1,000",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      rating: 4.8,
      reviews: 124,
      colors: ["Black", "Navy", "White", "Orange"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: "Premium quality cotton t-shirt with inspiring leadership quotes."
    },
    {
      id: 2,
      name: "Rise Above All Hoodie",
      category: "apparel",
      price: "৳1,500",
      originalPrice: "৳1,800",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop",
      rating: 4.9,
      reviews: 89,
      colors: ["Black", "Gray", "Navy"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: "Comfortable hoodie perfect for your transformation journey."
    },
    {
      id: 3,
      name: "Success Planner Journal",
      category: "stationery",
      price: "৳600",
      originalPrice: "৳750",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop",
      rating: 4.7,
      reviews: 156,
      colors: ["Brown", "Black", "Blue"],
      description: "Daily planner designed to help you achieve your goals systematically."
    },
    {
      id: 4,
      name: "Motivational Coffee Mug",
      category: "home",
      price: "৳400",
      originalPrice: "৳500",
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop",
      rating: 4.6,
      reviews: 203,
      colors: ["White", "Black", "Orange"],
      description: "Start your day with inspiration with our premium ceramic mug."
    },
    {
      id: 5,
      name: "Leadership Cap",
      category: "accessories",
      price: "৳500",
      originalPrice: "৳650",
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
      rating: 4.5,
      reviews: 78,
      colors: ["Black", "Navy", "White"],
      description: "Stylish cap with embroidered leadership logo."
    },
    {
      id: 6,
      name: "Transformation Notebook Set",
      category: "stationery",
      price: "৳900",
      originalPrice: "৳1,100",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop",
      rating: 4.8,
      reviews: 92,
      colors: ["Set of 3"],
      description: "Set of 3 premium notebooks for your personal development journey."
    },
    {
      id: 7,
      name: "Inspirational Wall Art",
      category: "home",
      price: "৳1,200",
      originalPrice: "৳1,500",
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
      rating: 4.9,
      reviews: 67,
      colors: ["Framed", "Canvas"],
      description: "Beautiful wall art with motivational quotes for your office or home."
    },
    {
      id: 8,
      name: "Success Mindset Water Bottle",
      category: "accessories",
      price: "৳700",
      originalPrice: "৳850",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
      rating: 4.7,
      reviews: 134,
      colors: ["Black", "White", "Orange"],
      description: "Stainless steel water bottle to keep you hydrated on your success journey."
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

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
                <FaTshirt className="text-4xl text-orange-primary" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
              Our <span className="text-orange-primary">Merchandise</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-8 leading-relaxed">
              Inspire yourself and others with our premium collection of motivational merchandise. 
              Each item is designed to remind you of your potential and keep you motivated on your journey to success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-orange-primary hover:bg-orange-light text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 107, 0, 0.3)" }}
                whileTap={{ scale: 0.95 }}
              >
                Shop Collection
              </motion.button>
              <motion.button
                className="border-2 border-white text-white hover:bg-white hover:text-dark-bg px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Catalog
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gradient-to-b from-dark-bg to-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <FaFilter className="mr-3 text-orange-primary" />
              Filter by Category
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-orange-primary text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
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
              Featured <span className="text-orange-primary">Products</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Premium quality merchandise designed to inspire and motivate you every day.
            </p>
          </motion.div>

          <motion.div
            ref={ref}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-orange-primary/50 transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  rotateX: 2,
                  rotateY: 2
                }}
                style={{
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Product Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                  
                  {/* Discount Badge */}
                  {product.originalPrice && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                        SALE
                      </span>
                    </div>
                  )}

                  {/* Quick Actions */}
                  <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-orange-primary transition-colors duration-200">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  {/* Rating */}
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-orange-primary' : 'text-gray-600'}`}
                        />
                      ))}
                      <span className="text-white text-sm ml-2">{product.rating}</span>
                    </div>
                    <span className="text-gray-400 text-sm ml-2">({product.reviews})</span>
                  </div>

                  {/* Product Name */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-orange-primary transition-colors duration-300">
                    {product.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Colors */}
                  {product.colors && (
                    <div className="mb-4">
                      <span className="text-xs text-gray-400 block mb-2">Available in:</span>
                      <div className="flex flex-wrap gap-1">
                        {product.colors.slice(0, 3).map((color, idx) => (
                          <span key={idx} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                            {color}
                          </span>
                        ))}
                        {product.colors.length > 3 && (
                          <span className="text-xs text-orange-primary">+{product.colors.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-orange-primary">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                  
                  {/* Add to Cart Button */}
                  <motion.button
                    className="w-full bg-orange-primary/20 hover:bg-orange-primary text-white py-3 rounded-lg font-semibold transition-all duration-300 border border-orange-primary/30 hover:border-orange-primary flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaShoppingCart className="mr-2" />
                    Add to Cart
                  </motion.button>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-orange-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>

          {/* Load More Button */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="border-2 border-orange-primary text-orange-primary hover:bg-orange-primary hover:text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Load More Products
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚚",
                title: "Free Shipping",
                description: "Free shipping on orders over ৳1,500"
              },
              {
                icon: "🔄",
                title: "Easy Returns",
                description: "30-day return policy on all items"
              },
              {
                icon: "⭐",
                title: "Premium Quality",
                description: "High-quality materials and printing"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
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
              Wear Your <span className="text-orange-primary">Success</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Every item in our collection is designed to inspire and remind you of your potential. 
              Start your day with motivation and end it with achievement.
            </p>
            <motion.button
              className="bg-orange-primary hover:bg-orange-light text-white px-12 py-5 rounded-full font-bold text-2xl transition-all duration-300 shadow-2xl"
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(255, 107, 0, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              Shop Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default MerchandisePage;