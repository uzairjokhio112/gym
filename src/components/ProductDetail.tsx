/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Share2, Heart, Ruler, ArrowRight, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { useState } from 'react';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export default function ProductDetail({ product, onBack }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [currentImg, setCurrentImg] = useState(0);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="fixed inset-0 z-[60] bg-charcoal overflow-y-auto pb-32"
    >
      {/* Header Actions */}
      <div className="fixed top-0 left-0 right-0 z-10 p-6 flex items-center justify-between pointer-events-none">
        <button 
          onClick={onBack}
          className="p-3 glass rounded-full pointer-events-auto hover:bg-white/10 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-3">
          <button className="p-3 glass rounded-full pointer-events-auto">
            <Share2 size={20} />
          </button>
          <button className="p-3 glass rounded-full pointer-events-auto">
            <Heart size={20} />
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative h-[60vh] w-full">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            src={product.images[currentImg]}
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {product.images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImg(idx)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentImg === idx ? 'w-4 bg-apollo-gold' : 'bg-gray-500'}`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-8 relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass p-8 rounded-[40px] shadow-2xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-neon-cyan text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">{product.category}</span>
              <h1 className="speed-text text-3xl leading-tight">{product.name}</h1>
            </div>
            <p className="speed-text text-2xl text-apollo-gold">${product.price}</p>
          </div>

          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Size Selection */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Select Size</h3>
              <button className="flex items-center gap-1.5 text-apollo-gold text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
                <Ruler size={14} /> Muscle-Fit Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 rounded-xl font-black italic text-sm transition-all duration-300 ${
                    selectedSize === size 
                    ? 'bg-apollo-gold text-black shadow-lg shadow-apollo-gold/20' 
                    : 'glass text-white/40 border-white/5 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-4 mb-8">
            {product.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-center gap-3 text-gray-300">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                <span className="text-sm font-medium">{highlight}</span>
              </div>
            ))}
          </div>

          {/* Fit Info */}
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 mb-8">
            <ShieldCheck size={20} className="text-apollo-gold" />
            <p className="text-xs text-gray-400 italic">{product.fits}</p>
          </div>

          {/* Add to Bag */}
          <button className="w-full py-6 bg-white text-black font-black italic uppercase text-lg rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-95 group">
             <span>Add to Bag</span>
             <span className="text-apollo-gold font-bold">${product.price}.00</span>
             <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
