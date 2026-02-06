
import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { TRANSITION } from '../motion/presets';
import { Info, Activity } from 'lucide-react';
import { WELCOME_DATA } from '../resources/welcome_phrases';

export const WelcomeHero = () => {
  const { profile } = useStore();
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % WELCOME_DATA.tips.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);
  
  const timeOfDay = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    if (hour < 21) return 'evening';
    return 'night';
  }, []);

  const greeting = useMemo(() => {
    const list = WELCOME_DATA.greetings[timeOfDay];
    const phrase = list[Math.floor(Math.random() * list.length)];
    return phrase.replace('{name}', profile.fullName.split(' ')[0] || 'Scholar');
  }, [profile.fullName, timeOfDay]);

  const energyStatus = useMemo(() => {
    if (profile.energyLevel > 80) return { label: 'Peak Focus', color: 'text-teal-500' };
    if (profile.energyLevel > 50) return { label: 'Steady Flow', color: 'text-indigo-500' };
    return { label: 'Gentle Mode', color: 'text-rose-500' };
  }, [profile.energyLevel]);

  return (
    <div className="relative pt-12 pb-20 px-6 overflow-hidden bg-white dark:bg-[#0B1020] transition-colors duration-500">
      <div className={`absolute inset-0 opacity-[0.03] dark:opacity-[0.07] bg-gradient-to-tr from-indigo-500 via-transparent to-teal-500 pointer-events-none`} />
      
      {!profile.reduceMotion && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: 200, x: i * 100, opacity: 0 }}
              animate={{ 
                y: [null, -100], 
                opacity: [0, 0.4, 0],
                x: i * 100 + (Math.sin(i) * 20)
              }}
              transition={{ 
                duration: 8 + i, 
                repeat: Infinity,
                delay: i * 2,
                ease: "linear"
              }}
              className="absolute text-gray-200 dark:text-gray-800"
            >
              <div className="w-1 h-1 bg-current rounded-full" />
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative z-10 space-y-6">
        <div className="flex justify-between items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={TRANSITION.medium}
            className="flex-1"
          >
            <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter leading-[0.95] font-display">
              {greeting}
            </h1>
            <p className="mt-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">
              {profile.schoolClass} LEVEL COMPANION
            </p>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-50 dark:bg-white/5 p-3 rounded-2xl flex flex-col items-center gap-1 border border-gray-100 dark:border-white/10"
          >
            <div className={`relative flex items-center justify-center`}>
               <Activity size={18} className={energyStatus.color} />
               <motion.div 
                 animate={{ opacity: [0.2, 0.5, 0.2] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className={`absolute inset-0 blur-md ${energyStatus.color.replace('text', 'bg')}`} 
               />
            </div>
            <span className="text-[8px] font-black uppercase text-gray-400">{energyStatus.label}</span>
          </motion.div>
        </div>

        <div className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2.5 rounded-2xl flex items-center gap-3 shadow-xl overflow-hidden min-h-[44px]">
          <div className="bg-indigo-500/20 p-1.5 rounded-lg shrink-0">
            <Info size={14} className="text-indigo-400 dark:text-indigo-600" />
          </div>
          <AnimatePresence mode="wait">
            <motion.p 
              key={tipIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-[11px] font-bold leading-tight"
            >
              {WELCOME_DATA.tips[tipIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 dark:from-[#050810] to-transparent pointer-events-none" />
    </div>
  );
};
