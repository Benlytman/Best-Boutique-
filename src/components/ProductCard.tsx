import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Heart, Phone } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  key?: any;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-brand-pink mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-brand-dark text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
            New
          </span>
        )}
        
        {product.isTopPick && (
          <span className="absolute top-4 left-4 bg-brand-gold text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
            Top Pick
          </span>
        )}

        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button className="w-12 h-12 rounded-full bg-white text-brand-dark flex items-center justify-center hover:bg-brand-gold hover:text-white transition-all transform -translate-y-4 group-hover:translate-y-0 duration-300">
            <Heart className="w-5 h-5" />
          </button>
          <a 
            href={`https://wa.me/254700000000?text=I'm interested in the ${product.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-white text-brand-dark flex items-center justify-center hover:bg-green-500 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="space-y-2 px-2">
        <div className="flex justify-between items-start gap-4">
          <h3 className="font-serif text-xl font-medium line-clamp-1 group-hover:text-brand-gold transition-colors">
            {product.name}
          </h3>
          <span className="font-sans font-semibold text-brand-gold whitespace-nowrap">
            KSh {product.price.toLocaleString()}
          </span>
        </div>
        <p className="text-neutral-500 text-sm font-light line-clamp-2">
          {product.description}
        </p>
        
        <button className="w-full mt-4 flex items-center justify-center gap-2 py-3 border border-brand-dark rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-brand-dark hover:text-white transition-all">
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
