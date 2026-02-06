
import React, { useState } from 'react';
import { useStore } from '../store';
import { COLORS, ICONS } from '../constants';
import { Plus, Trash2, X, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Subjects = () => {
  const { subjects, addSubject, deleteSubject, profile } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newSub, setNewSub] = useState({ name: '', color: COLORS[0], icon: 'book' });

  const handleSubmit = () => {
    if (newSub.name.trim()) {
      addSubject(newSub);
      setNewSub({ name: '', color: COLORS[0], icon: 'book' });
      setIsAdding(false);
    }
  };

  return (
    <div className="p-6 space-y-6 pb-32 min-h-screen bg-gray-50 dark:bg-[#050810]">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">Subjects</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{profile.schoolClass} Syllabus</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 p-3 rounded-2xl shadow-xl active:scale-95 transition-all"
        >
          <Plus size={24} strokeWidth={3} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {subjects.map(subject => (
          <motion.div 
            key={subject.id} 
            layoutId={subject.id}
            className="bg-white dark:bg-[#0B1020] p-6 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm flex flex-col items-center justify-center text-center space-y-3 relative group"
          >
            {!subject.isCompulsory ? (
              <button 
                onClick={() => deleteSubject(subject.id)}
                className="absolute top-4 right-4 p-1 text-gray-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 size={16} />
              </button>
            ) : (
              <div className="absolute top-4 right-4 text-gray-200 dark:text-white/10">
                <Lock size={14} />
              </div>
            )}
            
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
              style={{ backgroundColor: subject.color }}
            >
              {ICONS.find(i => i.name === subject.icon)?.component || <Plus size={24} />}
            </div>
            
            <div className="space-y-1">
              <h3 className="font-black text-gray-900 dark:text-white leading-tight">{subject.name}</h3>
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                {subject.isCompulsory ? 'Compulsory' : 'Elective'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/70 flex items-end justify-center z-[100] p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="bg-white dark:bg-[#0B1020] w-full max-w-md rounded-[3rem] p-8 space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Add Subject</h2>
                <button onClick={() => setIsAdding(false)} className="bg-gray-100 dark:bg-white/5 p-2 rounded-full text-gray-400">
                  <X size={20} strokeWidth={3} />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Subject Name</label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="e.g. Fine Art"
                    className="w-full text-lg font-bold p-5 bg-gray-50 dark:bg-white/5 rounded-3xl border-none outline-none dark:text-white"
                    value={newSub.name}
                    onChange={(e) => setNewSub({...newSub, name: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Theme Color</label>
                  <div className="flex flex-wrap gap-3">
                    {COLORS.map(c => (
                      <button
                        key={c}
                        onClick={() => setNewSub({...newSub, color: c})}
                        className={`w-10 h-10 rounded-full transition-all ${newSub.color === c ? 'scale-110 ring-4 ring-gray-100 dark:ring-white/10' : ''}`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Icon</label>
                  <div className="flex flex-wrap gap-2">
                    {ICONS.map(i => (
                      <button
                        key={i.name}
                        onClick={() => setNewSub({...newSub, icon: i.name})}
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                          newSub.icon === i.name ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' : 'bg-gray-100 dark:bg-white/5 text-gray-400'
                        }`}
                      >
                        {i.component}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleSubmit}
                  disabled={!newSub.name.trim()}
                  className="w-full py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-3xl shadow-2xl active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  Create Subject
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Subjects;
