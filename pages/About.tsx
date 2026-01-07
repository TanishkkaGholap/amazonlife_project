import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen">
       <div className="max-w-4xl mx-auto px-6">
         {/* Mission & Vision */}
         <div className="text-center mb-24 space-y-12">
           <div>
             <h2 className="text-cyan-400 font-medium tracking-wide uppercase mb-2">Our Mission</h2>
             <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
               Reimagining living through intelligence.
             </h1>
           </div>
           
           <div className="w-px h-16 bg-gradient-to-b from-transparent via-slate-700 to-transparent mx-auto" />

           <div>
             <h2 className="text-cyan-400 font-medium tracking-wide uppercase mb-2">Our Vision</h2>
             <p className="text-2xl md:text-3xl text-slate-300 font-light italic">
               "Homes that adapt, evolve, and think with you."
             </p>
           </div>
         </div>

         {/* Philosophy */}
         <div className="bg-slate-900/50 rounded-3xl p-8 md:p-12 mb-24 border border-white/5">
            <h3 className="text-2xl font-bold text-white mb-6">The Philosophy</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              We believe technology should be invisible. It should not demand your attention; it should give you time back. Amazon Life is built on the principle of "Anticipatory Design" — solving problems before you even notice them.
            </p>
            <p className="text-slate-400 leading-relaxed">
              From reducing global energy consumption through aggregate grid intelligence to extending human lifespans through proactive health monitoring, our scope goes beyond the four walls of your house.
            </p>
         </div>

         {/* Timeline */}
         <div className="relative border-l border-slate-800 ml-4 md:ml-0 md:pl-8 space-y-12">
            {[
              { year: "2024", title: "The Concept", desc: "Project initiated within Amazon's Future Labs." },
              { year: "2025", title: "Alpha Testing", desc: "First 500 intelligent homes deployed in Seattle." },
              { year: "2026", title: "Global Launch", desc: "Amazon Life becomes available worldwide." },
              { year: "2030", title: "CityOS Integration", desc: "The ecosystem expands to smart city infrastructure." }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className="relative pl-8 md:pl-0"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                 <div className="absolute -left-[5px] md:-left-[37px] top-1.5 w-3 h-3 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50" />
                 <span className="text-cyan-400 font-mono text-sm mb-1 block">{item.year}</span>
                 <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                 <p className="text-slate-400">{item.desc}</p>
              </motion.div>
            ))}
         </div>
       </div>
    </div>
  );
};