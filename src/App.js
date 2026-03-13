import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsCounter from './components/StatsCounter';
import Services from './components/Services';
import Events from './components/Events';
import RegistrationModal from './components/RegistrationModal';
import VideoModal from './components/VideoModal';
import Blog from './components/Blog';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Import Pages
import TrainingPage from './pages/TrainingPage';
import RiseAboveAllPage from './pages/RiseAboveAllPage';
import TeenageAcademyPage from './pages/TeenageAcademyPage';
import HRServicesPage from './pages/HRServicesPage';

// Home Page Component
const HomePage = ({ onRegisterClick, onWatchStoryClick }) => (
  <>
    <Hero onWatchStoryClick={onWatchStoryClick} />
    <StatsCounter />
    <Services />
    <Events onRegisterClick={onRegisterClick} />
    <Blog />
  </>
);

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleRegisterClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const handleWatchStoryClick = () => {
    setIsVideoModalOpen(true);
  };

  const handleCloseVideoModal = () => {
    setIsVideoModalOpen(false);
  };

  return (
    <Router>
      <div className="App min-h-screen bg-dark-bg text-white">
        <ScrollToTop />
        <Navbar />
        
        <Routes>
          <Route path="/" element={<HomePage onRegisterClick={handleRegisterClick} onWatchStoryClick={handleWatchStoryClick} />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/rise-above-all" element={<RiseAboveAllPage />} />
          <Route path="/teenage-academy" element={<TeenageAcademyPage />} />
          <Route path="/hr-services" element={<HRServicesPage />} />
        </Routes>
        
        <Footer />
        
        <RegistrationModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          selectedEvent={selectedEvent}
        />
        
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={handleCloseVideoModal}
          videoUrl={null} // You can add a YouTube embed URL here later
        />
      </div>
    </Router>
  );
}

export default App;
