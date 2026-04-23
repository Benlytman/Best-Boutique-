import { motion } from 'motion/react';
import { ShoppingCart, Menu, Phone, Heart, User, Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavbarProps {
  isBannerVisible?: boolean;
}

export default function Navbar({ isBannerVisible = true }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Shop', href: '#shop' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isBannerVisible ? 'top-10' : 'top-0'
      } ${
        isScrolled ? 'glass py-3 shadow-sm !top-0' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-brand-dark' : 'text-white'}`} />
            </button>
          </div>
          <a href="#home" className="text-2xl font-display font-bold tracking-tighter flex items-center">
             <span className={isScrolled ? 'text-brand-dark' : 'text-white'}>BESTLADY</span>
             <span className="text-brand-gold ml-1">BOUTIQUE</span>
          </a>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-widest font-medium hover:text-brand-gold transition-colors ${
                isScrolled ? 'text-brand-dark' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button className={`hover:text-brand-gold transition-colors ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
            <Search className="w-5 h-5" />
          </button>
          <div className="relative">
            <button className={`hover:text-brand-gold transition-colors ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
          <a 
            href="https://wa.me/254700000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-brand-gold text-white px-5 py-2 rounded-full text-xs font-bold tracking-widest hover:bg-brand-dark transition-all"
          >
            <Phone className="w-4 h-4" />
            WHATSAPP ORDER
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: isMobileMenuOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 bg-white z-[60] md:hidden p-8 flex flex-col"
      >
        <div className="flex justify-between items-center mb-12">
          <span className="text-xl font-display font-bold tracking-tighter">
            BESTLADY <span className="text-brand-gold">BOUTIQUE</span>
          </span>
          <button onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-8 h-8 text-brand-dark" />
          </button>
        </div>
        <div className="flex flex-col gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-serif font-medium text-brand-dark hover:text-brand-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/254700000000" 
            className="mt-4 flex items-center justify-center gap-3 bg-brand-gold text-white py-4 rounded-xl font-bold"
          >
            <Phone className="w-5 h-5" />
            Contact Kitale Store
          </a>
        </div>
      </motion.div>
    </nav>
  );
}
