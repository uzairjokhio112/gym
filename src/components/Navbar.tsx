/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag, TrendingUp, User, LayoutGrid } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export default function Navbar({ currentView, setView }: NavbarProps) {
  const items = [
    { id: 'home', icon: LayoutGrid, label: 'Shop' },
    { id: 'trends', icon: TrendingUp, label: 'Trends' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-8 pt-4 pointer-events-none">
      <div className="max-w-md mx-auto flex items-center justify-between bg-[#121212]/90 backdrop-blur-md border-t border-white/5 rounded-[32px] px-8 py-4 pointer-events-auto shadow-2xl">
        {items.map((item) => {
          const isActive = currentView === item.id || (item.id === 'home' && currentView === 'product');
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewState)}
              className="relative flex flex-col items-center gap-1 group transition-colors duration-300"
              id={`nav-${item.id}`}
            >
              <div className={`transition-all duration-300 ${isActive ? 'text-apollo-gold' : 'text-white/40 group-hover:text-white'}`}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute -bottom-1 w-1.5 h-1.5 bg-apollo-gold rounded-full shadow-[0_0_8px_rgba(234,179,8,0.6)]"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
