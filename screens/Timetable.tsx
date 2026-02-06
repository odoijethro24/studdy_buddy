
import React, { useState, useMemo } from 'react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Clock, Trash2, X, AlertCircle, CalendarDays, Zap } from 'lucide-react';
import { Card } from '../components/UI';
import { TimetableBlock } from '../types';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const Timetable = () => {
  const { timetable, subjects, addTimetableBlock, removeTimetableBlock, profile } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [activeDay, setActiveDay] = useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);
  const [newBlock, setNewBlock] = useState({
    day: 0,
    startTime: '08:00',
    endTime: '09:00',
    subjectId: subjects[0]?.id || '',
    type: 'CLASS' as const
  });

  const timetableByDay = useMemo(() => {
    const grouped: Record<number, TimetableBlock[]> = {};
    timetable.forEach(block => {
      if (!grouped[block.day]) grouped[block.day] = [];
      grouped[block.day].push(block);
    });
    Object.keys(grouped).forEach(day => {
      grouped[parseInt(day)].sort((a, b) => a.startTime.localeCompare(b.startTime));
    });
    return grouped;
  }, [timetable]);

  const handleAdd = () => {
    addTimetableBlock(newBlock);
    setIsAdding(false);
  };

  return (
    <div className="p-6 space-y-8 pb-32 bg-gray-50 dark:bg-[#050810] min-h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-gray-900 dark:text-white">Schedule</h1>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Your Weekly Focus Plan</p>
        </div>
        <button 
          onClick={() => {
            setNewBlock({...newBlock, day: activeDay, subjectId: subjects[0]?.id || ''});
            setIsAdding(true);
          }}
          className="p-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-[1.8rem] shadow-xl active:scale-95 transition-all"
        >
          <Plus size={24} strokeWidth={3} />
        </button>
      </div>

      {/* Day Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {DAYS.map((day, idx) => (
          <button
            key={day}
            onClick={() => setActiveDay(idx)}
            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
              activeDay === idx 
                ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' 
                : 'bg-white dark:bg-[#0B1020] text-gray-400 border-gray-100 dark:border-white/5'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={activeDay}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          className="space-y-4"
        >
          {profile.unebExamMode && (
            <div className="bg-rose-50 dark:bg-rose-500/10 p-5 rounded-[2.5rem] border border-rose-100 dark:border-rose-500/20 flex items-center gap-4">
              <Zap className="text-rose-500" size={24} fill="currentColor" />
              <p className="text-rose-600 dark:text-rose-400 text-xs font-black uppercase tracking-tight">
                UNEB EXAM MODE: FOCUS ON REVISION
              </p>
            </div>
          )}

          <div className="space-y-3">
            {timetableByDay[activeDay]?.length > 0 ? (
              timetableByDay[activeDay].map(block => {
                const subject = subjects.find(s => s.id === block.subjectId);
                return (
                  // Fix: Wrap Card in motion.div and move key to fix type error and improve layout animations
                  <motion.div key={block.id} layout>
                    <Card className="p-5 flex items-center justify-between border-none shadow-sm dark:bg-[#0B1020]">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-12 rounded-full" style={{ backgroundColor: subject?.color || '#ccc' }} />
                        <div>
                          <h4 className="font-black text-lg text-gray-900 dark:text-white leading-tight">{subject?.name || 'Study Block'}</h4>
                          <div className="flex items-center gap-2 mt-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <Clock size={12} />
                            <span>{block.startTime} — {block.endTime}</span>
                            <span className="bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded-lg text-[8px]">{block.type}</span>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeTimetableBlock(block.id)}
                        className="p-2 text-gray-200 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </Card>
                  </motion.div>
                );
              })
            ) : (
              <div className="py-20 px-6 border-4 border-dashed border-gray-100 dark:border-white/5 rounded-[3.5rem] text-center flex flex-col items-center justify-center space-y-4">
                <CalendarDays size={48} className="text-gray-200 dark:text-white/5" />
                <div>
                  <h3 className="text-lg font-black text-gray-300 dark:text-white/10 uppercase tracking-tighter">Day is Clear</h3>
                  <p className="text-[10px] font-bold text-gray-400/50 uppercase tracking-widest">Schedule a revision block above</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/70 flex items-end justify-center z-[100] p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              className="bg-white dark:bg-[#0B1020] w-full max-w-md rounded-[3rem] p-8 space-y-6"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Add Block</h2>
                <button onClick={() => setIsAdding(false)} className="text-gray-400"><X /></button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Start</label>
                    <input 
                      type="time"
                      value={newBlock.startTime}
                      onChange={e => setNewBlock({...newBlock, startTime: e.target.value})}
                      className="w-full p-5 bg-gray-50 dark:bg-white/5 rounded-3xl border-none outline-none font-black text-lg dark:text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">End</label>
                    <input 
                      type="time"
                      value={newBlock.endTime}
                      onChange={e => setNewBlock({...newBlock, endTime: e.target.value})}
                      className="w-full p-5 bg-gray-50 dark:bg-white/5 rounded-3xl border-none outline-none font-black text-lg dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Subject</label>
                   <div className="grid grid-cols-2 gap-2 max-h-[160px] overflow-y-auto no-scrollbar">
                     {subjects.map(s => (
                       <button
                         key={s.id}
                         onClick={() => setNewBlock({...newBlock, subjectId: s.id})}
                         className={`p-4 rounded-2xl text-[10px] font-black uppercase transition-all border-2 ${
                           newBlock.subjectId === s.id ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' : 'bg-gray-50 dark:bg-white/5 text-gray-400 border-transparent'
                         }`}
                       >
                         {s.name}
                       </button>
                     ))}
                   </div>
                </div>

                <button 
                  onClick={handleAdd}
                  disabled={!newBlock.subjectId}
                  className="w-full py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-3xl shadow-xl active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  Schedule for {DAYS[activeDay]}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Timetable;
