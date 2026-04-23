import { motion } from 'motion/react';
import { Phone, Instagram, Facebook, MapPin, Mail, Clock, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold tracking-tighter">
              BESTLADY <span className="text-brand-gold">BOUTIQUE</span>
            </h3>
            <p className="text-neutral-400 font-light leading-relaxed">
              Your one-stop beauty and salon supply store in Kitale. Providing high-quality, 
              affordable beauty and salon products for professionals and enthusiasts.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold text-brand-gold mb-8">Categories</h4>
            <ul className="space-y-4 text-neutral-400">
              <li><a href="#shop" className="hover:text-white transition-colors">Hair Care & Wigs</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Nail Supplies</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Skincare & Oils</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Salon Equipment</a></li>
              <li><a href="#shop" className="hover:text-white transition-colors">Cosmetics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold text-brand-gold mb-8">Contact Us</h4>
            <ul className="space-y-4 text-neutral-400">
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                <span>Kitale Town, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <span>hello@bestladyboutique.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-brand-gold shrink-0" />
                <span>Mon-Sat: 8am - 6pm</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest font-bold text-brand-gold mb-8">Loyalty Program</h4>
            <div className="space-y-4">
              <p className="text-neutral-400 text-sm">Join our Bestlady community for exclusive rewards, beauty tips, and 10% off your next professional order!</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-neutral-800 border-none px-4 py-3 rounded-l-lg w-full focus:ring-1 focus:ring-brand-gold"
                />
                <button className="bg-brand-gold text-white px-4 py-3 rounded-r-lg hover:bg-white hover:text-brand-dark transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-500 text-sm italic">
            © {new Date().getFullYear()} Bestlady Boutique Kitale. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold hover:text-brand-gold transition-all"
          >
            Back to Top <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
