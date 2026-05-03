/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { TrendingUp, Globe, Users, Zap, ExternalLink } from 'lucide-react';

export default function TrendsView() {
  const trends = [
    { title: 'Global Heatmap', value: '4.2M Active Trainers', icon: Globe, color: 'text-neon-cyan' },
    { title: 'Community Pulse', value: '+24% Growth', icon: Users, color: 'text-apollo-gold' },
    { title: 'Peak Velocity', value: 'Mach 2.1 Series', icon: Zap, color: 'text-white' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <header className="mb-12">
        <h2 className="speed-text text-5xl mb-2">APOLLO <span className="text-apollo-gold italic">PULSE</span></h2>
        <p className="text-gray-500 text-sm font-light">Real-time data from the global fitness collective.</p>
      </header>

      <div className="grid gap-6 mb-12">
        {trends.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-[32px] flex items-center justify-between border-white/5"
          >
            <div className="flex items-center gap-6">
              <div className={`p-4 rounded-3xl bg-white/5 ${item.color}`}>
                <item.icon size={28} />
              </div>
              <div>
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{item.title}</h3>
                <p className="speed-text text-xl text-white">{item.value}</p>
              </div>
            </div>
            <ExternalLink size={16} className="text-gray-600" />
          </motion.div>
        ))}
      </div>

      <section className="glass rounded-[40px] p-8 border-white/5 overflow-hidden relative">
        <div className="relative z-10">
          <h3 className="speed-text text-2xl mb-4">Elite Heatmap</h3>
          <div className="h-48 w-full bg-charcoal rounded-3xl overflow-hidden relative">
            {/* Visual mock of a heatmap */}
            <div className="absolute inset-0 opacity-20 filter blur-3xl">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-apollo-gold rounded-full" />
              <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-neon-cyan rounded-full" />
              <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-white/20 rounded-full" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <TrendingUp className="text-apollo-gold/20" size={80} />
            </div>
          </div>
          <p className="text-gray-500 text-xs mt-4 italic font-light">Showing top concentration of Apollo Athletes in NYC, London, and Tokyo.</p>
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-apollo-gold/10 blur-[80px] rounded-full" />
      </section>
    </div>
  );
}
