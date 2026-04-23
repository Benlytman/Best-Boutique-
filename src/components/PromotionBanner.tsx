import React from 'react';
import { motion } from 'motion/react';
import { X, Gift } from 'lucide-react';

interface PromotionBannerProps {
  onClose: () => void;
}

export default function PromotionBanner({ onClose }: PromotionBannerProps) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="bg-brand-gold text-white overflow-hidden relative z-[60]"
    >
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-4 text-center">
          <Gift className="w-4 h-4 animate-bounce" />
          <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
            Join our <span className="underline">Beauty Loyalty Program</span> & Get 10% Off Your First Purchase! 
            <span className="hidden md:inline ml-2">• CODE: BESTLADY10</span>
          </p>
          <button 
            onClick={onClose}
            className="absolute right-4 p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
  );
}
