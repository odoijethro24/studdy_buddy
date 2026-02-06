
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { Tone, StudyWindow, SchoolClass } from '../types';
import { ArrowRight, Sparkles, BookOpen, GraduationCap, ShieldCheck } from 'lucide-react';
import { SPRING } from '../motion/presets';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [schoolClass, setSchoolClass] = useState<SchoolClass>(SchoolClass.S3);
  const [window, setWindow] = useState(StudyWindow.AFTERNOON);
  const [tone, setTone] = useState(Tone.GENTLE);
  
  const updateProfile = useStore((state) => state.updateProfile);
  const initializeForClass = useStore((state) => state.initializeForClass);
  const navigate = useNavigate();

  const handleFinish = () => {
    updateProfile({
      fullName: name,
      schoolClass: schoolClass,
      studyWindow: window,
      tone: tone,
      hasCompletedOnboarding: true,
    });
    initializeForClass(schoolClass);
    navigate('/');
  };

  const nextStep = () => setStep(step + 1);

  return (
    <div className="min-h-screen bg-indigo-600 flex flex-col text-white max-w-md mx-auto overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full -ml-24 -mb-24 blur-3xl" />

      <div className="flex-1 flex flex-col p-8 pt-20">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 h-full flex flex-col"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={SPRING.bouncy}
                  className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md border border-white/20"
                >
                  <Sparkles size={40} className="text-white" />
                </motion.div>
                <h1 className="text-5xl font-black font-display leading-[0.9] tracking-tighter">
                  Welcome Scholar!
                </h1>
                <p className="text-indigo-100 font-bold text-lg leading-relaxed">
                  Study Buddy is your new home for focus, grades, and joy.
                </p>
              </div>

              <div className="space-y-4 pt-4 flex-1">
                <label className="block text-[10px] font-black opacity-70 uppercase tracking-[0.2em]">What is your full name?</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name..."
                  className="w-full bg-white/10 border-2 border-white/10 rounded-[2rem] py-5 px-8 text-xl font-bold text-white placeholder:text-white/20 focus:border-white/40 focus:bg-white/15 outline-none transition-all"
                />
                <div className="flex items-center gap-2 px-2 text-indigo-200">
                  <ShieldCheck size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Saved locally on this device only</span>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md border border-white/20">
                  <GraduationCap size={40} className="text-white" />
                </div>
                <h1 className="text-4xl font-black font-display tracking-tight">Your Class</h1>
                <p className="text-indigo-100 font-bold">Select your current level to load official compulsory subjects.</p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {Object.values(SchoolClass).map((c) => (
                  <motion.button
                    key={c}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSchoolClass(c)}
                    className={`py-5 rounded-[1.5rem] border-2 font-black transition-all ${
                      schoolClass === c ? 'bg-white text-indigo-600 border-white shadow-xl' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    {c}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md border border-white/20">
                  <BookOpen size={40} className="text-white" />
                </div>
                <h1 className="text-4xl font-black font-display tracking-tight">Study Style</h1>
                <p className="text-indigo-100 font-bold">When do you feel most energetic?</p>
              </div>

              <div className="space-y-3">
                {Object.values(StudyWindow).map((w) => (
                  <motion.button
                    key={w}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setWindow(w)}
                    className={`w-full py-5 px-8 rounded-[2rem] border-2 text-left font-black transition-all flex justify-between items-center ${
                      window === w ? 'bg-white text-indigo-600 border-white shadow-xl' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <span>{w}</span>
                    {window === w && <ArrowRight size={20} />}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-8 pb-12 flex items-center justify-between">
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <motion.div 
              key={s} 
              animate={{ width: step === s ? 32 : 8, backgroundColor: step === s ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.2)' }}
              className="h-2 rounded-full transition-all duration-300" 
            />
          ))}
        </div>
        <motion.button
          whileTap={{ scale: 0.9, rotate: 10 }}
          onClick={step === 3 ? handleFinish : nextStep}
          disabled={step === 1 && !name}
          className="h-20 w-20 bg-white rounded-[2rem] flex items-center justify-center text-indigo-600 shadow-2xl shadow-indigo-900/40 active:scale-95 transition-all disabled:opacity-50"
        >
          <ArrowRight size={32} strokeWidth={3} />
        </motion.button>
      </div>
    </div>
  );
};

export default Onboarding;
