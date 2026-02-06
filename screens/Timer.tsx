
import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';
import { Play, Pause, RotateCcw, Coffee, BookOpen, Clock, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Timer = () => {
  const profile = useStore((state) => state.profile);
  const addXP = useStore((state) => state.addXP);
  
  const [timeLeft, setTimeLeft] = useState(profile.pomodoroLength * 60);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [mode, setMode] = useState<'FOCUS' | 'BREAK'>('FOCUS');
  
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerComplete();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleTimerComplete = () => {
    setIsActive(false);
    if (mode === 'FOCUS') {
      addXP(50);
      setMode('BREAK');
      setTimeLeft(5 * 60);
    } else {
      setMode('FOCUS');
      setTimeLeft(profile.pomodoroLength * 60);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setMode('FOCUS');
    setTimeLeft(profile.pomodoroLength * 60);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalDuration = mode === 'BREAK' ? 5 * 60 : profile.pomodoroLength * 60;
  const progress = (timeLeft / totalDuration) * 100;

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#0B1020] h-full items-center justify-between py-12 px-6 overflow-hidden">
      
      {/* Header Info */}
      <div className="text-center space-y-2 pt-4">
        <motion.div 
          layout
          className={`inline-flex px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${
            mode === 'BREAK' ? 'bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400' : 'bg-gray-50 text-gray-500 dark:bg-white/5 dark:text-white/60'
          }`}
        >
          {mode === 'BREAK' ? "Time to Recharge" : "Deep Work Active"}
        </motion.div>
        <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">
          {mode === 'FOCUS' ? 'Focus Session' : 'Quick Break'}
        </h1>
      </div>

      {/* Main Timer Display - centered container */}
      <div className="relative flex-1 flex items-center justify-center w-full max-h-[400px]">
        <div className="relative w-[320px] h-[320px] flex items-center justify-center scale-90 sm:scale-100">
          
          {/* Circular Progress SVG */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="160"
              cy="160"
              r="145"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-gray-100 dark:text-white/5"
            />
            <motion.circle
              cx="160"
              cy="160"
              r="145"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 145}
              animate={{ strokeDashoffset: 2 * Math.PI * 145 * (1 - progress / 100) }}
              transition={{ duration: 1, ease: "linear" }}
              strokeLinecap="round"
              className={mode === 'BREAK' ? 'text-teal-500' : 'text-gray-900 dark:text-white'}
            />
          </svg>

          {/* Time digits */}
          <div className="text-center z-10 flex flex-col items-center">
            <motion.div
               animate={isActive ? { scale: [1, 1.05, 1], opacity: [1, 0.8, 1] } : {}}
               transition={{ repeat: Infinity, duration: 4 }}
            >
              {mode === 'BREAK' ? (
                  <Coffee size={40} className="text-teal-500 mb-2" />
              ) : (
                  <Target size={40} className="text-gray-900 dark:text-white mb-2" />
              )}
            </motion.div>
            <span className="text-8xl font-black tabular-nums tracking-tighter text-gray-900 dark:text-white leading-none">
              {minutes}<span className="text-gray-300 dark:text-white/20">:</span>{seconds < 10 ? `0${seconds}` : seconds}
            </span>
            <div className="mt-6 flex items-center gap-2 bg-gray-50 dark:bg-white/5 px-4 py-2 rounded-2xl border border-gray-100 dark:border-white/5">
              <Clock size={12} className="text-gray-400" />
              <span className="text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                {profile.pomodoroLength}m Session
              </span>
            </div>
          </div>

          {/* Background decoration */}
          {!profile.reduceMotion && isActive && (
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className={`absolute inset-0 rounded-full blur-3xl pointer-events-none ${mode === 'BREAK' ? 'bg-teal-500' : 'bg-indigo-500'}`}
            />
          )}
        </div>
      </div>

      {/* Control Panel */}
      <div className="w-full max-w-[340px] flex justify-between items-center gap-6 px-4 mb-8">
        <motion.button 
          whileTap={{ scale: 0.9, rotate: -45 }}
          onClick={resetTimer}
          className="w-16 h-16 bg-gray-50 dark:bg-white/5 rounded-[2rem] flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all border border-gray-100 dark:border-white/10"
        >
          <RotateCcw size={24} />
        </motion.button>

        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={toggleTimer}
          className={`flex-1 h-20 rounded-[2.5rem] flex items-center justify-center gap-3 shadow-2xl transition-all ${
            isActive 
              ? 'bg-rose-500 text-white shadow-rose-200 dark:shadow-rose-900/40' 
              : 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-gray-200 dark:shadow-black/50'
          }`}
        >
          {isActive ? (
            <>
              <Pause size={28} strokeWidth={3} />
              <span className="font-black uppercase text-xs tracking-widest">Pause</span>
            </>
          ) : (
            <>
              <Play size={28} strokeWidth={3} fill="currentColor" />
              <span className="font-black uppercase text-xs tracking-widest">Start Focus</span>
            </>
          )}
        </motion.button>

        <div className="w-16 h-16" /> {/* Symmetrical balance spacer */}
      </div>

    </div>
  );
};

export default Timer;
