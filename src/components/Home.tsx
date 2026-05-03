/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MOCK_COLLECTIONS, MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';
import { ArrowRight, Zap, Trophy, Flame } from 'lucide-react';

interface HomeProps {
  onSelectProduct: (product: Product) => void;
}

export default function Home({ onSelectProduct }: HomeProps) {
  return (
    <main className="pt-24 pb-32 px-6 overflow-x-hidden">
      {/* Hero Section */}
      <section className="mb-12">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
           className="relative h-[480px] rounded-[40px] overflow-hidden group"
        >
          <img 
            src="https://images.unsplash.com/photo-1548690312-e3b507d17a12?q=80&w=1974&auto=format&fit=crop"
            alt="Hero"
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-90" />
          
          <div className="absolute top-8 left-8 flex gap-2">
            <div class="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 glass">
              <Zap size={14} className="text-apollo-gold" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-white">High Performance</span>
            </div>
          </div>

          <div className="absolute bottom-10 left-10 right-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="speed-text text-6xl mb-4 text-white leading-[0.9]">
                UNLEASH <br /> 
                <span className="text-apollo-gold">TITAN</span> FORCE
              </h2>
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-8 font-bold max-w-[240px] leading-relaxed">
                The Elite Compression Series is here. Engineered for the gods of iron.
              </p>
              <div className="flex gap-4">
                <button className="bg-white text-black px-8 py-5 rounded-2xl text-xs font-black italic uppercase flex items-center gap-2 hover:bg-apollo-gold transition-all duration-300 transform active:scale-95 group">
                  SHOP SERIES <ArrowRight size={18} className="text-apollo-gold transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Quick Stats / Vibe Check */}
      <section className="mb-12 grid grid-cols-3 gap-4">
        {[
          { icon: Trophy, label: 'Elite Pro', color: 'text-apollo-gold' },
          { icon: Flame, label: 'Limitless', color: 'text-orange-500' },
          { icon: Zap, label: 'Kinetic', color: 'text-neon-cyan' },
        ].map((stat, i) => (
          <div key={i} className="glass p-4 rounded-3xl flex flex-col items-center justify-center gap-2 text-center">
            <stat.icon size={20} className={stat.color} />
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Trending Collections */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="speed-text text-2xl">CURATED DROPS</h3>
            <div className="h-1 w-12 bg-apollo-gold mt-1" />
          </div>
          <button className="text-gray-500 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">See Archive</button>
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide snap-x">
          {MOCK_COLLECTIONS.map((collection, idx) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex-shrink-0 w-72 h-[400px] rounded-[32px] overflow-hidden relative group snap-center"
            >
              <img 
                src={collection.image}
                alt={collection.name}
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <span className="text-apollo-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">Collection {idx + 1}</span>
                <h4 className="speed-text text-3xl mb-2 leading-none">{collection.name}</h4>
                <p className="text-gray-400 text-xs line-clamp-2 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">{collection.description}</p>
              </div>
              <div className="absolute top-6 right-6">
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* New Arrivals Grid */}
      <section className="pb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="speed-text text-2xl">LATEST GEAR</h3>
            <div className="h-1 w-12 bg-neon-cyan mt-1" />
          </div>
          <div className="flex gap-2">
            {['All', 'Tops', 'Bottoms'].map((cat) => (
              <button key={cat} className="text-[10px] font-bold px-3 py-1.5 rounded-full glass border-white/5 hover:bg-white/10 transition-colors">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10">
          {MOCK_PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => onSelectProduct(product)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden glass mb-4">
                <img 
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-transparent transition-colors duration-500" />
                {product.isNew && (
                  <div className="absolute top-4 left-4 bg-neon-cyan text-charcoal text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-lg shadow-neon-cyan/20">
                    New
                  </div>
                )}
                <div className="absolute bottom-4 right-4 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                   <div className="p-3 bg-white rounded-full text-charcoal shadow-xl">
                    <ArrowRight size={20} />
                   </div>
                </div>
              </div>
              <div className="px-2">
                <h4 className="text-sm font-bold text-white mb-1 group-hover:text-apollo-gold transition-colors">{product.name}</h4>
                <div className="flex items-center justify-between">
                  <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{product.category}</p>
                  <p className="text-white text-sm font-mono tracking-tight">${product.price}.00</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
