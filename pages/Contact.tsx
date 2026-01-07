import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Mail, MapPin } from 'lucide-react';
import { Button } from '../components/Button';

export const Contact: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    { q: "Do I need specific hardware?", a: "Amazon Life works best with our certified sensor suite, but integrates with most Matter-compatible devices." },
    { q: "Is my data private?", a: "Absolutely. All processing happens locally on your Home Brain hub. Only encrypted, anonymized insights are synced for global optimization." },
    { q: "What happens if the internet goes down?", a: "Your home continues to function perfectly. Local processing ensures automation never stops." }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Contact Form */}
        <div>
          <h1 className="text-4xl font-bold text-white mb-6">Get in Touch</h1>
          <p className="text-slate-400 mb-8">
            Have questions about the future of living? Our team is ready to answer.
          </p>

          <div className="space-y-6 mb-12">
            <div className="flex items-start space-x-4 text-slate-300">
              <Mail className="text-cyan-500 mt-1" />
              <div>
                <p className="font-semibold text-white">Email</p>
                <p>hello@amazonlife.future</p>
              </div>
            </div>
            <div className="flex items-start space-x-4 text-slate-300">
              <MapPin className="text-cyan-500 mt-1" />
              <div>
                <p className="font-semibold text-white">HQ</p>
                <p>410 Terry Ave N, Seattle, WA</p>
              </div>
            </div>
          </div>

          <form className="space-y-4 bg-slate-900/50 p-6 rounded-3xl border border-white/5" onSubmit={(e) => e.preventDefault()}>
             <div>
               <label className="block text-sm text-slate-400 mb-1">Name</label>
               <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 focus:outline-none transition-colors" placeholder="Jane Doe" />
             </div>
             <div>
               <label className="block text-sm text-slate-400 mb-1">Email</label>
               <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 focus:outline-none transition-colors" placeholder="jane@example.com" />
             </div>
             <div>
               <label className="block text-sm text-slate-400 mb-1">Message</label>
               <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-cyan-500 focus:outline-none transition-colors" placeholder="Tell us about your home..." />
             </div>
             <Button fullWidth>Send Message</Button>
          </form>
        </div>

        {/* FAQ */}
        <div>
           <h2 className="text-2xl font-bold text-white mb-8">Frequently Asked Questions</h2>
           <div className="space-y-4">
             {faqs.map((item, i) => (
               <div key={i} className="bg-slate-900 border border-white/5 rounded-xl overflow-hidden">
                 <button 
                   onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                   className="w-full flex items-center justify-between p-4 text-left text-white font-medium hover:bg-slate-800 transition-colors"
                 >
                   {item.q}
                   {activeIndex === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                 </button>
                 <AnimatePresence>
                   {activeIndex === i && (
                     <motion.div
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: 'auto', opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                     >
                       <div className="p-4 pt-0 text-slate-400 text-sm border-t border-white/5">
                         {item.a}
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
};