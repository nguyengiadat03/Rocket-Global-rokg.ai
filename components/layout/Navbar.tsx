
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket } from 'lucide-react';
import { NAV_LINKS } from '../../constants';
import Container from '../ui/Container';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Close menu on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Scroll lock when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function to restore scroll on unmount
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-dark/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}`}>
        <Container className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold font-poppins text-white">
            <Rocket className="h-6 w-6 text-tech-green" />
            <span>ROCKET GLOBAL</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
              >
                {link.label}
                <span className={`absolute bottom-[-4px] left-0 h-0.5 bg-tech-green transition-all duration-300 ${location.pathname === link.href || (link.href === '/about' && location.pathname === '/') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
          </nav>
          <div className="hidden md:block">
            <Link to="/contact" className="btn-primary text-sm px-5 py-2">
              Đăng ký Demo
            </Link>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white" aria-label="Toggle menu">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="fixed top-20 right-4 w-[calc(100vw-2rem)] max-w-xs bg-gray-900/90 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="flex flex-col p-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="px-4 py-3 text-base font-medium text-gray-200 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-2 pt-3 border-t border-gray-700">
                   <Link to="/contact" className="btn-primary w-full text-center">
                    Đăng ký Demo
                  </Link>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;