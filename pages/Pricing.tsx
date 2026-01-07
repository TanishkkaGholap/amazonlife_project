import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '../components/Button';
import { PricingTier } from '../types';

const tiers: PricingTier[] = [
  {
    name: "Basic",
    price: { monthly: "$19", yearly: "$190" },
    features: [
      "LifeOS Dashboard",
      "Connect up to 10 devices",
      "Basic Automation Rules",
      "Mobile App Access"
    ]
  },
  {
    name: "Plus",
    recommended: true,
    price: { monthly: "$39", yearly: "$390" },
    features: [
      "Everything in Basic",
      "Energy Intelligence",
      "Wellness Sync (2 users)",
      "Connect up to 50 devices",
      "Priority Support"
    ]
  },
  {
    name: "Pro",
    price: { monthly: "$79", yearly: "$790" },
    features: [
      "Complete Intelligent Ecosystem",
      "Unlimited Devices",
      "Advanced Security AI",
      "Predictive Maintenance",
      "24/7 Dedicated Concierge"
    ]
  }
];

export const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
          <p className="text-slate-400">Choose the level of intelligence that fits your home.</p>
          
          {/* Toggle */}
          <div className="flex items-center justify-center mt-8 space-x-4">
            <span className={`text-sm ${!isYearly ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-8 bg-slate-800 rounded-full p-1 relative transition-colors focus:outline-none"
            >
              <motion.div 
                className="w-6 h-6 bg-cyan-500 rounded-full shadow-md"
                animate={{ x: isYearly ? 24 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm ${isYearly ? 'text-white' : 'text-slate-500'}`}>Yearly <span className="text-cyan-400 text-xs">(Save 20%)</span></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl border flex flex-col ${
                tier.recommended 
                  ? 'bg-slate-900 border-cyan-500/50 shadow-2xl shadow-cyan-900/20' 
                  : 'bg-slate-950/50 border-slate-800'
              }`}
            >
              {tier.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Recommended
                </div>
              )}
              
              <h3 className="text-xl font-semibold text-white mb-2">{tier.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{isYearly ? tier.price.yearly : tier.price.monthly}</span>
                <span className="text-slate-500">/{isYearly ? 'yr' : 'mo'}</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start text-sm text-slate-300">
                    <Check size={16} className="text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <Button 
                variant={tier.recommended ? 'primary' : 'secondary'} 
                fullWidth
              >
                Choose {tier.name}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};