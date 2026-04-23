import React from 'react';
import { motion } from 'motion/react';
import { CategoryInfo } from '../types';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: CategoryInfo;
  key?: any;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative aspect-[4/5] rounded-3xl overflow-hidden group cursor-pointer"
    >
      <img 
        src={category.image} 
        alt={category.title}
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-linear-to-t from-brand-dark/90 via-brand-dark/20 to-transparent flex flex-col justify-end p-8">
        <h3 className="text-white text-3xl font-display font-medium mb-3 group-hover:text-brand-gold transition-colors">
          {category.title}
        </h3>
        <p className="text-white/70 text-sm font-light mb-6 line-clamp-2">
          {category.description}
        </p>
        <div className="flex items-center gap-2 text-white font-bold tracking-widest text-[10px] uppercase opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
          EXPLORE COLLECTION <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}
