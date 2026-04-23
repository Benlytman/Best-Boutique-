import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag, Store } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1595476108010-b4d1f80d77d2?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Boutique Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-brand-accent uppercase tracking-[0.3em] font-bold text-sm mb-6 block">
              KITALE'S PREMIER BEAUTY HUB
            </span>
            <h1 className="text-5xl md:text-8xl font-display font-medium text-white leading-[1.1] mb-8">
              Refining Your <span className="italic gold-text">Natural Beauty</span>
            </h1>
            <p className="text-neutral-200 text-lg md:text-xl font-light mb-12 leading-relaxed max-w-lg">
              Your professional partner in high-quality salon supplies, exquisite wigs, 
              and premium skincare essentials.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-brand-dark px-10 py-5 rounded-full font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-3 hover:bg-brand-gold hover:text-white transition-all group">
                <ShoppingBag className="w-4 h-4" />
                SHOP NOW
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-transparent border border-white text-white px-10 py-5 rounded-full font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-3 hover:bg-white hover:text-brand-dark transition-all">
                <Store className="w-4 h-4" />
                VISIT KITALE STORE
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative vertical rail text */}
      <div className="hidden lg:block absolute right-12 bottom-24 z-10">
        <div className="writing-vertical-rl rotate-180 flex items-center gap-6">
          <div className="h-24 w-[1px] bg-white/30" />
          <span className="text-white/50 uppercase tracking-[0.5em] text-[10px] font-bold">
            BESTLADY BOUTIQUE • EST 2024
          </span>
        </div>
      </div>
    </section>
  );
}
