import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaTrophy, FaQuoteLeft, FaPlay, FaFilter } from 'react-icons/fa';

const SuccessStoriesPage = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Stories' },
    { id: 'leadership', name: 'Leadership' },
    { id: 'personal', name: 'Personal Growth' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'teenage', name: 'Youth Development' }