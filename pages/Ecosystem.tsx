import React from 'react';
import { motion } from 'framer-motion';
import { Tablet, Car, Watch, Cloud, Wifi, Speaker } from 'lucide-react';

export const Ecosystem: React.FC = () => {
  const nodes = [
    { id: 1, icon: Tablet, label: "Smart Hub", x: "50%", y: "50%" },
    { id: 2, icon: Car, label: "EV Charging", x: "20%", y: "30%" },
    { id: 3, icon: Watch, label: "Wearables", x: "80%", y: "30%" },
    { id: 4, icon: Cloud, label: "Cloud Core", x: "50%", y: "15%" },
    { id: 5, icon: Wifi, label: "Sensors", x: "20%", y: "70%" },
    { id: 6, icon: Speaker, label: "Appliances", x: "80%", y: "70%" },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 h-full flex flex-col">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">The Connected Ecosystem</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Everything connects. Everything communicates. A seamless fabric of intelligence.
          </p>
        </div>

        {/* Interactive Diagram Area */}
        <div className="relative w-full h-[600px] bg-slate-900/30 rounded-3xl border border-white/5 overflow-hidden">
          {/* Connecting Lines (SVG overlay) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            <line x1="50%" y1="50%" x2="20%" y2="30%" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="50%" y1="50%" x2="80%" y2="30%" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="50%" y1="50%" x2="50%" y2="15%" stroke="#06b6d4" strokeWidth="2" />
            <line x1="50%" y1="50%" x2="20%" y2="70%" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5,5" />
            <line x1="50%" y1="50%" x2="80%" y2="70%" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5,5" />
          </svg>

          {nodes.map((node, i) => (
            <motion.div
              key={node.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{ left: node.x, top: node.y }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-xl transition-all hover:scale-110 cursor-pointer ${
                  node.id === 1 ? 'bg-cyan-600 text-white shadow-cyan-500/40' : 'bg-slate-800 text-slate-300 border border-white/10 hover:border-cyan-500 hover:text-cyan-400'
              }`}>
                <node.icon size={28} />
              </div>
              <span className="text-sm font-medium text-slate-300 bg-slate-900/80 px-3 py-1 rounded-full border border-white/5">
                {node.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Feature List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="p-6 bg-slate-900 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                <h3 className="text-xl font-bold text-white mb-2">Automotive</h3>
                <p className="text-slate-400 text-sm">Your car prepares the house before you arrive. Pre-heating, lighting, and garage access automated.</p>
            </div>
            <div className="p-6 bg-slate-900 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                <h3 className="text-xl font-bold text-white mb-2">Wearables</h3>
                <p className="text-slate-400 text-sm">Heart rate spikes trigger relaxing playlists. Sleep data optimizes morning wake-up sequences.</p>
            </div>
            <div className="p-6 bg-slate-900 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                <h3 className="text-xl font-bold text-white mb-2">Sensors</h3>
                <p className="text-slate-400 text-sm">Presence detection, air quality monitoring, and leak detection weave a safety net around you.</p>
            </div>
        </div>
      </div>
    </div>
  );
};