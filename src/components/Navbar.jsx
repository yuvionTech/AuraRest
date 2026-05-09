import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Visit Us', href: '#visit' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? 'bg-luxBlack/90 backdrop-blur-md py-3 md:py-4 shadow-lg' : 'bg-transparent py-5 md:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center w-full">
        {/* Logo */}
        <a href="#" className="font-serif text-2xl lg:text-3xl tracking-widest text-luxWhite uppercase">
          Aura
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium tracking-widest uppercase hover:text-luxGold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#reservation"
            className="px-6 py-2 border border-luxGold text-luxGold text-sm tracking-widest uppercase hover:bg-luxGold hover:text-luxBlack transition-all duration-300"
          >
            Reservation
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-luxWhite"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-luxBlack z-50 flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-6 right-6 text-luxWhite"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-serif text-3xl tracking-widest uppercase text-luxWhite hover:text-luxGold transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#reservation"
                className="mt-4 px-8 py-3 border border-luxGold text-luxGold text-xl font-serif tracking-widest uppercase hover:bg-luxGold hover:text-luxBlack transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Reservation
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
