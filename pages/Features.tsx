import React from 'react';
import { motion } from 'framer-motion';
import {  LayoutDashboard, Brain, Zap, Heart, Shield } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const data = [
  { name: '00:00', uv: 40 },
  { name: '04:00', uv: 30 },
  { name: '08:00', uv: 85 },
  { name: '12:00', uv: 50 },
  { name: '16:00', uv: 65 },
  { name: '20:00', uv: 90 },
  { name: '24:00', uv: 45 },
];

export const Features: React.FC = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Core Systems</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A comprehensive breakdown of the intelligence powering your ecosystem.
          </p>
        </div>

        <div className="space-y-24">
          {/* LifeOS Dashboard */}
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 mb-2">
                <LayoutDashboard size={24} />
              </div>
              <h2 className="text-3xl font-bold text-white">LifeOS Dashboard</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Your command center. The LifeOS interface brings together device status, health metrics, and family schedules into one fluid, intuitive timeline. It adapts to your context, showing you exactly what you need, when you need it.
              </p>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3"/> Unified control panel</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3"/> Context-aware widgets</li>
                <li className="flex items-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3"/> Voice-first interaction</li>
              </ul>
            </div>
            <motion.div 
              className="flex-1 w-full p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              {/* Mock UI */}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 bg-slate-800/50 p-4 rounded-2xl h-32 flex items-center justify-between border border-white/5">
                  <div>
                    <p className="text-sm text-slate-400">Good Morning</p>
                    <p className="text-2xl text-white font-semibold">23°C • Clear Sky</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-yellow-500/20" />
                </div>
                <div className="bg-slate-800/50 p-4 rounded-2xl h-32 border border-white/5">
                  <p className="text-sm text-slate-400 mb-2">Security</p>
                  <div className="flex items-center text-green-400 font-medium"><Shield size={16} className="mr-2"/> Armed</div>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-2xl h-32 border border-white/5">
                  <p className="text-sm text-slate-400 mb-2">Energy</p>
                  <p className="text-xl text-white">4.2 kWh</p>
                  <p className="text-xs text-green-400">-12% vs avg</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Home Brain AI */}
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 mb-2">
                <Brain size={24} />
              </div>
              <h2 className="text-3xl font-bold text-white">Home Brain AI</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                The neural network of your home. It doesn't just listen; it learns. By analyzing patterns in your daily routine, Home Brain automates lighting, climate, and security without you lifting a finger.
              </p>
            </div>
            <div className="flex-1 w-full h-64 relative bg-slate-900/50 rounded-3xl overflow-hidden flex items-center justify-center border border-white/5">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900/40 via-slate-950 to-slate-950" />
               <div className="relative z-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-xl animate-pulse" />
               <Brain size={64} className="relative z-10 text-cyan-400" />
            </div>
          </div>

          {/* Energy Optimizer */}
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-yellow-500/20 text-yellow-400 mb-2">
                <Zap size={24} />
              </div>
              <h2 className="text-3xl font-bold text-white">Energy Optimizer</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Real-time monitoring meets algorithmic efficiency. The system intelligently manages high-load appliances to run during off-peak hours, slashing your carbon footprint and your utility bills.
              </p>
            </div>
            <motion.div 
              className="flex-1 w-full h-80 bg-slate-900/80 p-6 rounded-3xl border border-white/5"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-white font-medium mb-4">Live Consumption</h3>
              <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#eab308" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <Area type="monotone" dataKey="uv" stroke="#eab308" fillOpacity={1} fill="url(#colorUv)" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Wellness Sync */}
          <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
             <div className="flex-1 space-y-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 mb-2">
                <Heart size={24} />
              </div>
              <h2 className="text-3xl font-bold text-white">Wellness Sync</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Your home cares for you. By syncing with your wearables, Amazon Life adjusts lighting to help you sleep better, purifies air when allergies spike, and suggests routines to lower stress.
              </p>
            </div>
             <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5 text-center">
                    <p className="text-rose-400 text-2xl font-bold">7.5h</p>
                    <p className="text-slate-400 text-sm">Sleep Quality</p>
                </div>
                <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5 text-center">
                    <p className="text-rose-400 text-2xl font-bold">68 bpm</p>
                    <p className="text-slate-400 text-sm">Resting HR</p>
                </div>
                <div className="col-span-2 bg-slate-800/50 p-6 rounded-2xl border border-white/5 flex items-center justify-between">
                    <div>
                        <p className="text-white font-semibold">Air Quality Index</p>
                        <p className="text-slate-400 text-xs">Purifier Active</p>
                    </div>
                    <div className="text-green-400 font-bold text-xl">12 (Excellent)</div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};