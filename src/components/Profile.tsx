/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Settings, LogOut, ChevronRight, Trophy, Target, Activity } from 'lucide-react';

export default function ProfileView() {
  const stats = [
    { label: 'Workouts', value: '142', icon: Activity },
    { label: 'Achievements', value: '12', icon: Trophy },
    { label: 'Daily Goal', value: '92%', icon: Target },
  ];

  const menu = [
    'Order History',
    'Apollo Elite Membership',
    'Workout Analytics',
    'Connected Devices',
    'Size Profile'
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <header className="flex flex-col items-center mb-12">
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-[32px] overflow-hidden border-2 border-apollo-gold p-1">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
              alt="User"
              className="w-full h-full object-cover rounded-[24px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -bottom-1 -right-1 w-6 h-6 bg-neon-cyan rounded-full border-4 border-charcoal" 
          />
        </div>
        <h2 className="speed-text text-3xl mb-1">AXEL STEEL</h2>
        <p className="text-apollo-gold text-xs font-black uppercase tracking-[0.3em]">Titan Tier Member</p>
      </header>

      {/* Stats Board */}
      <div className="grid grid-cols-3 gap-3 mb-12">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-4 rounded-3xl flex flex-col items-center gap-2 border-white/5">
            <stat.icon size={18} className="text-gray-400" />
            <span className="text-lg font-mono font-bold">{stat.value}</span>
            <span className="text-[8px] font-black uppercase tracking-widest text-gray-500">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Menu List */}
      <div className="space-y-3 mb-12">
        {menu.map((item, i) => (
          <button key={i} className="w-full glass p-5 rounded-2xl flex items-center justify-between group hover:bg-white/5 transition-colors text-left border-white/5">
            <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{item}</span>
            <ChevronRight size={18} className="text-gray-600 group-hover:text-apollo-gold transition-colors" />
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        <button className="flex-1 glass p-4 rounded-2xl flex items-center justify-center gap-2 text-gray-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">
          <Settings size={16} /> Settings
        </button>
        <button className="flex-1 glass p-4 rounded-2xl flex items-center justify-center gap-2 text-red-500/50 hover:text-red-500 transition-colors text-xs font-bold uppercase tracking-widest">
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </div>
  );
}
