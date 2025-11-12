
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import SolutionsPage from './pages/SolutionsPage';
import ForBusinessPage from './pages/ForBusinessPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import Particles from './components/ui/Particles';
import RocketerLifePage from './pages/RocketerLifePage';
import ChatbotWidget from './components/ui/ChatbotWidget';
import AboutPage from './pages/AboutPage';

const particleColors = ['#7CBF42', '#ffffff', '#555555'];

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="fixed inset-0 z-0 bg-brand-dark">
        <Particles
          particleColors={particleColors}
          particleCount={200}
          particleSpread={15}
          speed={0.1}
          particleBaseSize={150}
          sizeRandomness={1}
          moveParticlesOnHover={true}
          particleHoverFactor={4}
          alphaParticles={true}
          disableRotation={false}
          cameraDistance={25}
        />
      </div>

      <div className="relative z-10 flex flex-col h-full bg-transparent app-container">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/for-business" element={<ForBusinessPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/rocketer-life" element={<RocketerLifePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <ChatbotWidget />
      </div>
    </HashRouter>
  );
};

export default App;