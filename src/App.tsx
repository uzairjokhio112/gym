/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Home from './components/Home';
import ProductDetail from './components/ProductDetail';
import TrendsView from './components/Trends';
import ProfileView from './components/Profile';
import { ViewState, Product } from './types';

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBack = () => {
    setView('home');
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-charcoal text-white font-sans selection:bg-apollo-gold/30">
      <Header />
      
      <AnimatePresence mode="wait" initial={false}>
        {view === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Home onSelectProduct={handleSelectProduct} />
          </motion.div>
        )}

        {view === 'product' && selectedProduct && (
          <motion.div
            key="product-detail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ProductDetail 
              product={selectedProduct} 
              onBack={handleBack} 
            />
          </motion.div>
        )}

        {view === 'trends' && (
          <motion.div
            key="trends"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <TrendsView />
          </motion.div>
        )}

        {view === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <ProfileView />
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar currentView={view} setView={setView} />

      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#0A0A0A]">
        <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-apollo-gold opacity-[0.05] blur-[120px] rounded-full" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-neon-cyan opacity-[0.03] blur-[150px] rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02),transparent)]" />
      </div>
    </div>
  );
}
