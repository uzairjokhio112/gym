/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingCart, Search, Bell } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="pointer-events-auto"
      >
        <span className="speed-text text-2xl tracking-tighter text-apollo-gold">
          APOLLO
        </span>
      </motion.div>

      <div className="flex gap-4 items-center pointer-events-auto">
        <button className="p-2 glass rounded-full" id="search-btn">
          <Search size={20} className="text-white" />
        </button>
        <button className="p-2 glass rounded-full relative" id="cart-btn">
          <ShoppingCart size={20} className="text-white" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-neon-cyan rounded-full border border-charcoal"></span>
        </button>
      </div>
    </header>
  );
}
