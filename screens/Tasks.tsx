
import React, { useState } from 'react';
import { useStore } from '../store';
import { Priority } from '../types';
import { Plus, Trash2, CheckCircle2, Circle, Clock, Paperclip, ChevronDown, ChevronUp, CheckSquare, Square, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Tasks = () => {
  const { tasks, subjects, addTask, toggleTask, deleteTask, toggleSubTask, profile } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  
  const [newTask, setNewTask] = useState({
    title: '',
    subjectId: subjects[0]?.id || '',
    priority: Priority.MEDIUM,
    duration: 30,
    dueDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title) return;
    addTask({ ...newTask, description: '' });
    setNewTask({
      title: '',
      subjectId: subjects[0]?.id || '',
      priority: Priority.MEDIUM,
      duration: 30,
      dueDate: new Date().toISOString().split('T')[0]
    });
    setIsAdding(false);
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.isCompleted === b.isCompleted) {
        if (a.priority === b.priority) return 0;
        return a.priority === Priority.HIGH ? -1 : 1;
    }
    return a.isCompleted ? 1 : -1;
  });

  return (
    <div className="p-6 space-y-6 pb-32 min-h-screen bg-gray-50 dark:bg-[#050810]">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white font-display">Goal List</h1>
            <p className="text-gray-400 dark:text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">{profile.schoolClass} Tracker</p>
        </div>
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsAdding(true)}
          className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 p-3 rounded-2xl shadow-2xl shadow-indigo-100 dark:shadow-none transition-all"
        >
          <Plus size={24} strokeWidth={3} />
        </motion.button>
      </div>

      <div className="space-y-4">
        {sortedTasks.map(task => {
          const subject = subjects.find(s => s.id === task.subjectId);
          const isExpanded = expandedTask === task.id;
          
          return (
            <motion.div 
              key={task.id}
              layout
              className={`bg-white dark:bg-[#0B1020] rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm transition-all overflow-hidden ${task.isCompleted ? 'opacity-50 grayscale' : 'hover:border-indigo-100 dark:hover:border-white/10'}`}
            >
              <div className="p-6 flex items-center gap-5">
                <button 
                    onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }}
                    className="shrink-0"
                >
                    {task.isCompleted ? (
                    <CheckCircle2 className="text-teal-500" fill="currentColor" strokeWidth={2.5} size={28} />
                    ) : (
                    <div className="w-7 h-7 border-2 border-gray-200 dark:border-white/10 rounded-xl" />
                    )}
                </button>
                
                <div 
                    className="flex-1 min-w-0 cursor-pointer"
                    onClick={() => setExpandedTask(isExpanded ? null : task.id)}
                >
                    <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: subject?.color }} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{subject?.name}</span>
                    </div>
                    <h4 className={`font-black text-lg text-gray-900 dark:text-white ${task.isCompleted ? 'line-through' : ''} leading-tight`}>{task.title}</h4>
                    <div className="flex items-center gap-3 mt-1.5 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                    <div className="flex items-center gap-1">
                        <Clock size={12} />
                        <span>{task.duration}m</span>
                    </div>
                    {task.subTasks.length > 0 && (
                        <span>{task.subTasks.filter(st => st.isCompleted).length}/{task.subTasks.length} Subtasks</span>
                    )}
                    </div>
                </div>

                <button onClick={() => setExpandedTask(isExpanded ? null : task.id)}>
                    {isExpanded ? <ChevronUp size={20} className="text-gray-300" /> : <ChevronDown size={20} className="text-gray-300" />}
                </button>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-gray-50/50 dark:bg-white/[0.02] px-6 pb-6 pt-2 border-t border-gray-50 dark:border-white/5 space-y-4"
                  >
                    <div className="space-y-3">
                        <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <CheckSquare size={14} /> Checklist
                        </h5>
                        <div className="space-y-3">
                            {task.subTasks.map(st => (
                                <motion.div 
                                    key={st.id} 
                                    whileTap={{ x: 5 }}
                                    className="flex items-center gap-3 py-1 cursor-pointer"
                                    onClick={() => toggleSubTask(task.id, st.id)}
                                >
                                    {st.isCompleted ? <CheckSquare size={18} className="text-indigo-500" /> : <Square size={18} className="text-gray-300 dark:text-gray-700" />}
                                    <span className={`text-sm font-bold ${st.isCompleted ? 'line-through text-gray-400' : 'text-gray-700 dark:text-gray-200'}`}>{st.title}</span>
                                </motion.div>
                            ))}
                            {task.subTasks.length === 0 && (
                              <button className="text-[10px] font-black text-gray-300 dark:text-gray-700 uppercase tracking-widest border border-dashed border-gray-200 dark:border-white/5 p-4 w-full rounded-2xl">
                                Tap to add subtasks
                              </button>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-white/5">
                        <button className="flex items-center gap-2 text-[10px] font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-4 py-2 rounded-xl uppercase tracking-widest">
                            <Paperclip size={14} /> Files ({task.attachments.length})
                        </button>
                        <button 
                            onClick={() => deleteTask(task.id)}
                            className="text-rose-500 hover:text-rose-600 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest"
                        >
                            <Trash2 size={14} /> Remove
                        </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 bg-black/70 flex items-end justify-center z-[100] p-4 backdrop-blur-md">
            <motion.div 
              initial={{ y: 200, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 200, opacity: 0 }}
              className="bg-white dark:bg-[#0B1020] w-full max-w-md rounded-[3.5rem] p-8 space-y-6 shadow-2xl"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight font-display">New Goal</h2>
                <button onClick={() => setIsAdding(false)} className="bg-gray-100 dark:bg-white/5 p-2 rounded-full text-gray-400">
                  <X size={20} strokeWidth={3} />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest px-1">What's the plan?</label>
                  <input
                      autoFocus
                      type="text"
                      placeholder="e.g. Complete Revision Unit 4"
                      className="w-full text-lg font-bold p-6 bg-gray-50 dark:bg-white/5 rounded-3xl border-none outline-none dark:text-white shadow-inner"
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest px-1">Subject</label>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto no-scrollbar">
                    {subjects.map(s => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setNewTask({...newTask, subjectId: s.id})}
                        className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all border-2 ${
                          newTask.subjectId === s.id ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white shadow-xl' : 'bg-gray-50 dark:bg-white/5 text-gray-400 border-transparent'
                        }`}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest px-1">Priority</label>
                      <div className="flex gap-2">
                          {[Priority.LOW, Priority.MEDIUM, Priority.HIGH].map(p => (
                              <button
                                  key={p}
                                  type="button"
                                  onClick={() => setNewTask({...newTask, priority: p})}
                                  className={`flex-1 py-4 rounded-2xl text-[9px] font-black transition-all ${
                                      newTask.priority === p ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-100 dark:bg-white/5 text-gray-400'
                                  }`}
                              >
                                  {p}
                              </button>
                          ))}
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest px-1">Duration (min)</label>
                      <input 
                        type="number"
                        className="w-full p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border-none text-sm font-black outline-none shadow-inner dark:text-white"
                        value={newTask.duration}
                        onChange={(e) => setNewTask({...newTask, duration: parseInt(e.target.value) || 0})}
                      />
                   </div>
                </div>

                <button 
                  onClick={handleSubmit}
                  disabled={!newTask.title}
                  className="w-full py-6 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black text-lg rounded-[2rem] shadow-2xl active:scale-[0.98] transition-all disabled:opacity-50 mt-4"
                >
                  Create Goal
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tasks;
