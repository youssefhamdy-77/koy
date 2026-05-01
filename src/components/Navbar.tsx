import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Menu as MenuIcon, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          <Coffee className="w-8 h-8 text-brand-espresso" />
          <span className="font-serif text-2xl font-bold text-brand-espresso">Koy Cafe</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#menu" className="text-brand-dark hover:text-brand-caramel transition-colors font-medium">Menu</a>
          <a href="#story" className="text-brand-dark hover:text-brand-caramel transition-colors font-medium">Our Story</a>
          <a href="#contact" className="text-brand-dark hover:text-brand-caramel transition-colors font-medium">Contact</a>
          <a href="#play" className="btn-primary flex items-center gap-2">
            Play With Us
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-dark" onClick={() => setMobileMenuOpen(true)}>
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-brand-white z-50 flex flex-col p-6"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)}>
                <X className="w-8 h-8 text-brand-dark" />
              </button>
            </div>
            <div className="flex flex-col items-center gap-8 mt-20 text-2xl font-serif">
              <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-caramel transition-colors">Menu</a>
              <a href="#story" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-caramel transition-colors">Our Story</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-caramel transition-colors">Contact</a>
              <a href="#play" onClick={() => setMobileMenuOpen(false)} className="btn-primary mt-4">Play With Us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
