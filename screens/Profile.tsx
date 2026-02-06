
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { Card } from '../components/UI';
import { 
  User, Award, ChevronRight, Info, BookOpen, 
  Settings2, Moon, Sun, Monitor, Type, GraduationCap, X, Target
} from 'lucide-react';
import { AppTheme, SchoolClass } from '../types';

const Profile = () => {
  const { profile, updateProfile, changeClass, badges, tasks, subjects } = useStore();
  const [showAbout, setShowAbout] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [showClassPicker, setShowClassPicker] = useState(false);

  return (
    <div className="p-6 space-y-8 animate-fadeIn pb-32 min-h-screen bg-gray-50 dark:bg-[#050810]">
      {/* Header Profile */}
      <div className="flex flex-col items-center text-center space-y-6 pt-6">
        <motion.div 
          className="relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-32 h-32 bg-gray-900 dark:bg-white rounded-[3.5rem] flex items-center justify-center text-white dark:text-gray-900 shadow-2xl">
            <User size={64} strokeWidth={2.5} />
          </div>
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -bottom-1 -right-1 bg-white dark:bg-[#0B1020] p-2.5 rounded-[1.8rem] shadow-lg border border-gray-50 dark:border-white/5"
          >
            <div className="bg-teal-500 w-9 h-9 rounded-2xl flex items-center justify-center text-white">
              <Award size={18} />
            </div>
          </motion.div>
        </motion.div>
        
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tighter text-gray-900 dark:text-white">{profile.fullName}</h1>
          <button 
            onClick={() => setShowClassPicker(true)}
            className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white/10 text-white dark:text-white px-4 py-1.5 rounded-full hover:scale-105 transition-transform shadow-lg shadow-black/20"
          >
            <span className="text-[10px] font-black uppercase tracking-widest">{profile.schoolClass} LEVEL</span>
            <ChevronRight size={14} className="opacity-50" />
          </button>
        </div>
      </div>

      {/* Stats Table */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: GraduationCap, label: 'Level', val: profile.level, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
          { icon: Sun, label: 'Streak', val: profile.streak, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-500/10' },
          { icon: BookOpen, label: 'Subjects', val: subjects.length, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
          { icon: Award, label: 'Badges', val: badges.length, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' }
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-6 border-none shadow-none bg-white dark:bg-[#0B1020]">
              <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-4`}>
                <item.icon size={22} />
              </div>
              <div className="text-2xl font-black text-gray-900 dark:text-white leading-none">{item.val}</div>
              <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-1">{item.label}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Preferences Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight flex items-center gap-2 px-2">
          <Settings2 size={20} /> Preferences
        </h2>
        
        <div className="bg-white dark:bg-[#0B1020] rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden p-2 space-y-1">
          <button 
            onClick={() => setShowThemePicker(true)}
            className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-white/5 rounded-[2rem] transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white rounded-2xl">
                <Moon size={22} />
              </div>
              <div className="text-left">
                <span className="font-bold text-gray-800 dark:text-gray-100 block">Appearance</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Theme: {profile.theme}</span>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-300 group-hover:text-indigo-600" />
          </button>

          <button 
            onClick={() => updateProfile({ reduceMotion: !profile.reduceMotion })}
            className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-white/5 rounded-[2rem] transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white rounded-2xl">
                <Monitor size={22} />
              </div>
              <div className="text-left">
                <span className="font-bold text-gray-800 dark:text-gray-100 block">Motion Effects</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Status: {profile.reduceMotion ? 'Reduced' : 'Full'}</span>
              </div>
            </div>
            <div className={`w-12 h-6 rounded-full transition-colors relative ${profile.reduceMotion ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-white/10'}`}>
              <motion.div 
                className="w-4 h-4 bg-white rounded-full absolute top-1"
                animate={{ left: profile.reduceMotion ? 24 : 4 }}
              />
            </div>
          </button>

          <button 
            onClick={() => setShowAbout(true)}
            className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-white/5 rounded-[2rem] transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white rounded-2xl">
                <Info size={22} />
              </div>
              <span className="font-bold text-gray-800 dark:text-gray-100">About App</span>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </button>
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showClassPicker && (
          <div className="fixed inset-0 bg-black/80 flex items-end justify-center z-[100] p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              className="bg-white dark:bg-[#0B1020] w-full max-w-md rounded-[3rem] p-8 space-y-6"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Select Class</h3>
                <button onClick={() => setShowClassPicker(false)} className="text-gray-400"><X /></button>
              </div>
              <p className="text-xs font-bold text-gray-400 leading-relaxed uppercase tracking-widest">
                Changing class will smoothly migrate your subjects to the new level.
              </p>
              <div className="grid grid-cols-3 gap-3">
                {Object.values(SchoolClass).map((c) => (
                  <button
                    key={c}
                    onClick={() => { changeClass(c); setShowClassPicker(false); }}
                    className={`py-5 rounded-3xl font-black transition-all border-2 ${
                      profile.schoolClass === c 
                        ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' 
                        : 'bg-gray-50 dark:bg-white/5 border-transparent text-gray-400 hover:bg-gray-100'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {showAbout && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-[100] backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-[#0B1020] w-full max-w-sm rounded-[3.5rem] p-10 space-y-8 shadow-2xl relative overflow-hidden"
            >
              <div className="text-center space-y-6">
                <div className="w-24 h-24 bg-gray-900 dark:bg-white rounded-[2.5rem] mx-auto flex items-center justify-center text-white dark:text-gray-900 shadow-xl">
                  <BookOpen size={48} strokeWidth={2.5} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white font-display tracking-tight text-center">Study Buddy</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-bold leading-relaxed px-4 text-center">
                    The #1 local companion for secondary learners. No AI. No cloud. Just focus.
                  </p>
                </div>
                <div className="py-8 border-t border-b border-gray-100 dark:border-white/5">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4 text-center">Master Creator</p>
                  <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-[2.5rem] border border-gray-100 dark:border-white/5">
                    <p className="text-gray-900 dark:text-white font-black text-lg leading-tight text-center">
                      Made by Daria Mwiza Mugarura — S.3 Green, Greenhill Academy Kibuli
                    </p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setShowAbout(false)}
                className="w-full py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-[2rem] active:scale-95 transition-all shadow-xl"
              >
                Back to Focus
              </button>
            </motion.div>
          </div>
        )}

        {showThemePicker && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-[100] backdrop-blur-md">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white dark:bg-[#0B1020] w-full max-w-sm rounded-[3.5rem] p-8 space-y-8 shadow-2xl"
            >
              <h3 className="text-2xl font-black text-gray-900 dark:text-white text-center tracking-tight">Appearance</h3>
              
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: AppTheme.DEFAULT, label: 'Modern Graphite', icon: Sun, bg: 'bg-indigo-50 dark:bg-indigo-500/10', text: 'text-indigo-600' },
                  { id: AppTheme.CALM, label: 'Teal Focus', icon: Target, bg: 'bg-teal-50 dark:bg-teal-500/10', text: 'text-teal-600' },
                  { id: AppTheme.DARK, label: 'Midnight', icon: Moon, bg: 'bg-slate-900', text: 'text-white' }
                ].map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => { updateProfile({ theme: theme.id }); setShowThemePicker(false); }}
                    className={`w-full p-4 rounded-[2.5rem] flex items-center gap-4 transition-all border-2 ${
                      profile.theme === theme.id ? 'border-gray-900 dark:border-white' : 'border-gray-50 dark:border-white/5 hover:border-gray-100 dark:hover:border-white/10'
                    }`}
                  >
                    <div className={`w-10 h-10 ${theme.bg} ${theme.text} rounded-2xl flex items-center justify-center shrink-0`}>
                      <theme.icon size={20} />
                    </div>
                    <span className="font-bold text-gray-800 dark:text-white">{theme.label}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center px-2">
                  <span className="text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest flex items-center gap-2"><Type size={16} /> Font Scale</span>
                  <div className="flex gap-2">
                    {[1, 2, 3].map(s => (
                      <button 
                        key={s} 
                        onClick={() => updateProfile({ fontSize: s })}
                        className={`w-10 h-10 rounded-xl font-black transition-all ${profile.fontSize === s ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' : 'bg-gray-100 dark:bg-white/5 text-gray-400'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowThemePicker(false)}
                className="w-full py-5 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white font-black rounded-[2rem] active:scale-95 transition-all"
              >
                Save
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
