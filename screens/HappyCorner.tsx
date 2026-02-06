
import React, { useState, useMemo } from 'react';
import { useStore } from '../store';
import { AFFIRMATIONS } from '../constants';
import { Sparkles, Heart, Zap, MessageCircleHeart, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
// Added missing import for Card component
import { Card } from '../components/UI';

const HappyCorner = () => {
  const { memos, addMemo, profile } = useStore();
  const [newMemo, setNewMemo] = useState('');
  const [showInput, setShowInput] = useState(false);

  const dailyAffirmation = useMemo(() => {
    return AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];
  }, []);

  const handleAddMemo = () => {
    if (newMemo.trim()) {
      addMemo(newMemo.trim());
      setNewMemo('');
      setShowInput(false);
    }
  };

  return (
    <div className="p-6 space-y-8 animate-fadeIn pb-32 min-h-screen bg-gray-50 dark:bg-[#050810]">
      <div className="text-center space-y-3 pt-6">
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="inline-flex p-5 bg-rose-50 dark:bg-rose-500/10 rounded-[2rem] text-rose-500 mb-2 shadow-xl shadow-rose-100/50 dark:shadow-none"
        >
          <Heart size={40} fill="currentColor" />
        </motion.div>
        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter font-display">Happy Corner</h1>
        <p className="text-gray-400 dark:text-gray-500 font-bold uppercase text-[10px] tracking-widest">A space for peace & joy</p>
      </div>

      {/* Daily Affirmation Card */}
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-br from-rose-500 to-indigo-600 p-10 rounded-[3.5rem] text-white text-center shadow-2xl shadow-rose-200 dark:shadow-none relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
        <Sparkles size={24} className="mx-auto mb-6 opacity-40" />
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60 mb-3">Daily Affirmation</h3>
        <p className="text-2xl font-black italic leading-tight tracking-tight">"{dailyAffirmation}"</p>
      </motion.div>

      {/* Sweet Memos Section */}
      <div className="space-y-6">
        <div className="flex justify-between items-center px-2">
          <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Sweet Memos</h2>
          <button 
            onClick={() => setShowInput(true)}
            className="flex items-center gap-2 bg-white dark:bg-white/5 px-4 py-2 rounded-xl text-rose-500 font-black text-[10px] uppercase tracking-widest shadow-sm border border-rose-50 dark:border-white/5"
          >
            <Plus size={16} /> New Memo
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {memos.length === 0 ? (
            <div className="bg-white dark:bg-[#0B1020] border-2 border-dashed border-rose-100 dark:border-white/5 rounded-[3rem] p-16 text-center flex flex-col items-center justify-center space-y-4">
              <MessageCircleHeart className="text-rose-100 dark:text-white/5" size={64} />
              <div className="space-y-1">
                <p className="text-gray-400 font-black uppercase text-[10px] tracking-widest">No memos yet</p>
                <p className="text-gray-300 dark:text-gray-600 text-xs font-bold italic">Capture a moment that made you smile.</p>
              </div>
            </div>
          ) : (
            memos.map((memo, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-[#0B1020] p-6 rounded-[2.5rem] border border-rose-50 dark:border-white/5 shadow-sm flex gap-5 items-start"
              >
                <div className="w-12 h-12 bg-rose-50 dark:bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-400 flex-shrink-0">
                  <Heart size={24} />
                </div>
                <p className="text-gray-700 dark:text-gray-200 font-bold italic text-lg leading-relaxed">"{memo}"</p>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Quick Activity Suggestion */}
      <Card className="p-8 bg-amber-50 dark:bg-amber-500/5 border-amber-100 dark:border-amber-500/10 rounded-[3rem] relative overflow-hidden">
        <div className="flex items-center gap-4 mb-4 relative z-10">
          <div className="p-3 bg-amber-500 text-white rounded-2xl shadow-lg shadow-amber-200">
            <Zap size={24} strokeWidth={2.5} />
          </div>
          <h3 className="font-black text-xl text-amber-900 dark:text-amber-400 tracking-tight">Need a Boost?</h3>
        </div>
        <p className="text-amber-800 dark:text-amber-200/60 font-bold text-sm leading-relaxed mb-6 relative z-10">
          Take 2 minutes to breathe. Close your eyes and imagine your biggest goal for <span className="underline decoration-2 underline-offset-4">{profile.schoolClass}</span> coming true.
        </p>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="w-full bg-amber-500 text-white font-black py-4 rounded-[1.5rem] text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-amber-200 dark:shadow-none"
        >
          Start Break
        </motion.button>
      </Card>

      <AnimatePresence>
        {showInput && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6 z-[100] backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-[#0B1020] w-full max-w-sm rounded-[3.5rem] p-10 space-y-8 shadow-2xl"
            >
              <div className="flex justify-between items-center">
                 <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight font-display">New Memo</h3>
                 <button onClick={() => setShowInput(false)} className="text-gray-400 hover:text-gray-600"><X /></button>
              </div>
              <textarea
                autoFocus
                className="w-full h-40 p-6 bg-rose-50/50 dark:bg-white/5 rounded-[2.5rem] border-none outline-none focus:ring-4 focus:ring-rose-100 dark:focus:ring-white/10 resize-none text-gray-800 dark:text-white font-bold italic text-lg leading-relaxed shadow-inner"
                placeholder="What's making you happy today?"
                value={newMemo}
                onChange={(e) => setNewMemo(e.target.value)}
              />
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowInput(false)}
                  className="flex-1 py-4 font-black text-[10px] text-gray-400 uppercase tracking-widest"
                >
                  Discard
                </button>
                <button 
                  onClick={handleAddMemo}
                  disabled={!newMemo.trim()}
                  className="flex-1 py-4 bg-rose-500 text-white font-black rounded-[1.5rem] shadow-xl shadow-rose-200 dark:shadow-none uppercase text-[10px] tracking-widest active:scale-95 disabled:opacity-50"
                >
                  Save Thought
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HappyCorner;
