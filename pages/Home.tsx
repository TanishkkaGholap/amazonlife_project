import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Zap, Activity, ShieldCheck, Leaf, Sun, Wind, Lock } from 'lucide-react';
import { Button } from '../components/Button';
import { NavLink } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
        {/* Ambient Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-cyan-400 text-sm font-medium backdrop-blur-sm mb-6">
              The Future of Living is Here
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
              Welcome to <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">Amazon Life</span> <br />
              Your Personal Intelligent Living Ecosystem.
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
              Smarter home. Smarter you. An AI-driven living system that manages energy, health, home devices, and daily life automatically.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button size="lg" onClick={() => window.location.hash = '#features'}>
                Explore Features <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline">
                Join the Waitlist
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is Amazon Life? */}
      <section className="py-24 bg-slate-950 relative z-10" id="features">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Features that Think for You</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Advanced robotics and AI converge to create a home that doesn't just respond, but anticipates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Cpu, title: "Smart Home Brain", desc: "Centralized AI processing that learns your habits and optimizes your environment." },
              { icon: Zap, title: "Energy Intelligence", desc: "Real-time consumption monitoring and automated grid-balancing to save costs." },
              { icon: Activity, title: "LifeOS Dashboard", desc: "A unified interface for every aspect of your life, from health to schedule." },
              { icon: ShieldCheck, title: "Predictive AI", desc: "Security that acts before threats happen, keeping your sanctuary safe." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-cyan-500/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors text-slate-300">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Why Amazon Life Matters</h2>
              <p className="text-slate-400 mb-8 text-lg">
                It's not just about convenience. It's about sustainable, secure, and harmonious living.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Leaf, title: "Sustainability", text: "Carbon footprint reduction." },
                  { icon: Sun, title: "Comfort", text: "Perfect ambiance, always." },
                  { icon: Wind, title: "Automation", text: "Zero-effort management." },
                  { icon: Lock, title: "Security", text: "Military-grade protection." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3 p-4 rounded-xl bg-white/5 border border-white/5">
                    <item.icon className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl rounded-full" />
              <div className="relative bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 aspect-square flex flex-col justify-between overflow-hidden">
                <div className="space-y-4">
                  <div className="h-2 w-24 bg-white/20 rounded-full" />
                  <div className="h-2 w-16 bg-white/20 rounded-full" />
                </div>
                <div className="mt-auto">
                   <div className="flex items-center space-x-4 mb-4">
                     <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500/50" />
                     <div className="space-y-2">
                       <div className="h-2 w-32 bg-white/20 rounded-full" />
                       <div className="h-2 w-20 bg-white/20 rounded-full" />
                     </div>
                   </div>
                   <div className="p-4 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
                     <p className="text-cyan-300 font-mono text-sm">System Status: OPTIMAL</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-950">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-12">Visionaries love Life</h2>
            <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/5 relative">
              <div className="text-6xl text-slate-700 absolute top-4 left-6 font-serif">"</div>
              <p className="text-xl text-slate-300 italic mb-6 relative z-10">
                "Amazon Life hasn't just automated my home; it's given me back hours of my week. The health integration alone is worth the investment."
              </p>
              <div className="flex items-center justify-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden">
                  <img src="https://picsum.photos/100/100" alt="User" className="w-full h-full object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold text-sm">Sarah Jenkins</p>
                  <p className="text-cyan-500 text-xs">Early Adopter</p>
                </div>
              </div>
            </div>
         </div>
      </section>
    </div>
  );
};