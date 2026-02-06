
import React, { useMemo, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { WelcomeHero } from '../components/WelcomeHero';
import { Card, AnimatedCheckbox, ProgressRing } from '../components/UI';
import { Flame, Battery, Zap, Trophy, ArrowRight, Star, AlertCircle, Timer, CheckCircle, Heart, ChevronRight } from 'lucide-react';
import { Priority } from '../types';
import { useNavigate } from 'react-router-dom';
import { STAGGER, TRANSITION, SPRING } from '../motion/presets';
import confetti from 'canvas-confetti';

const Dashboard = () => {
  const { profile, tasks, subjects, toggleTask, calculateEnergy, memos } = useStore();
  const navigate = useNavigate();
  const [activePreview, setActivePreview] = useState<string | null>(null);
  
  useEffect(() => {
    calculateEnergy();
    const interval = setInterval(calculateEnergy, 60000 * 15);
    return () => clearInterval(interval);
  }, [calculateEnergy]);

  const todayTasks = useMemo(() => {
    return tasks
      .filter(t => !t.isCompleted)
      .sort((a, b) => a.priority === Priority.HIGH ? -1 : 1);
  }, [tasks]);

  const progress = useMemo(() => {
    if (tasks.length === 0) return 0;
    return Math.round((tasks.filter(t => t.isCompleted).length / tasks.length) * 100);
  }, [tasks]);

  const handleToggle = (id: string) => {
    toggleTask(id);
    const task = tasks.find(t => t.id === id);
    if (task && !task.isCompleted && task.priority === Priority.HIGH) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#0B1020', '#FFFFFF', '#0D9488']
      });
    }
  };

  const nextTask = todayTasks[0];
  const memoCount = memos.length;

  return (
    <div className="pb-32 bg-gray-50 dark:bg-[#050810] min-h-screen transition-colors duration-500">
      <WelcomeHero />

      <div className="px-6 -mt-10 relative z-20 space-y-10">
        
        {/* Quick-Start Cards with Previews */}
        <div className="grid grid-cols-1 gap-4">
          {[
            { 
              id: 'tasks',
              label: 'Today’s Tasks', 
              icon: CheckCircle, 
              path: '/tasks',
              summary: nextTask ? `Next: ${nextTask.title}` : 'All caught up!',
              count: todayTasks.length,
              color: 'text-indigo-600'
            },
            { 
              id: 'pomodoro',
              label: 'Start Pomodoro', 
              icon: Timer, 
              path: '/timer',
              summary: `${profile.pomodoroLength} min session`,
              count: null,
              color: 'text-teal-600'
            },
            { 
              id: 'joy',
              label: 'Happy Corner', 
              icon: Heart, 
              path: '/happy',
              summary: memoCount > 0 ? `${memoCount} memos saved` : 'Save a thought!',
              count: null,
              color: 'text-rose-600'
            }
          ].map((item, idx) => (
            <motion.div
              key={item.id}
              layoutId={`card-${item.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING.soft, delay: idx * 0.1 }}
            >
              <Card 
                onClick={() => navigate(item.path)}
                className="p-6 flex items-center justify-between border-none shadow-xl dark:bg-[#0B1020] dark:shadow-none group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 bg-gray-50 dark:bg-white/5 rounded-3xl flex items-center justify-center ${item.color} shrink-0`}>
                    <item.icon size={28} />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-black text-lg text-gray-900 dark:text-white leading-tight">{item.label}</h3>
                    <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 truncate max-w-[180px]">
                      {item.summary}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {item.count !== null && item.count > 0 && (
                    <span className="bg-indigo-600 text-white text-[10px] font-black px-2 py-0.5 rounded-lg">{item.count}</span>
                  )}
                  <div className="text-gray-200 dark:text-gray-800 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Global Progress Snapshot */}
        <div className="space-y-4">
          <div className="flex justify-between items-end px-1">
             <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">Your Snapshot</h2>
             <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Local Session</span>
          </div>
          <Card className="p-8 relative overflow-hidden bg-white dark:bg-[#0B1020] border-none shadow-xl">
            <div className="flex justify-between items-center relative z-10">
              <div className="space-y-2">
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Overall Progress</div>
                <div className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter leading-none">{progress}%</div>
                <p className="text-xs font-bold text-gray-400 dark:text-gray-500">Term metrics stored locally.</p>
              </div>
              <ProgressRing progress={progress} size={96} strokeWidth={12} color={profile.accentColor || "#0B1020"} />
            </div>
            {/* Texture/Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
          </Card>
        </div>

        {/* Priority Quick-List */}
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">Next Focus</h2>
            <button 
              onClick={() => navigate('/tasks')}
              className="text-[10px] font-black text-indigo-600 uppercase tracking-wider bg-indigo-50 dark:bg-indigo-500/10 px-4 py-2 rounded-full"
            >
              Full List
            </button>
          </div>

          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {todayTasks.length === 0 ? (
                <motion.div className="py-12 text-center text-gray-400 font-bold italic">
                  No pending tasks. Relax!
                </motion.div>
              ) : (
                todayTasks.slice(0, 3).map((task, idx) => {
                  const subject = subjects.find(s => s.id === task.subjectId);
                  return (
                    <motion.div
                      key={task.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card 
                        className="p-4 flex items-center gap-4 bg-white dark:bg-[#0B1020] border-none shadow-sm"
                        onClick={() => handleToggle(task.id)}
                      >
                        <AnimatedCheckbox 
                          checked={task.isCompleted} 
                          onChange={() => handleToggle(task.id)} 
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-gray-800 dark:text-gray-100 truncate leading-none mb-1">
                            {task.title}
                          </h4>
                          <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                            {subject?.name} • {task.duration}m
                          </span>
                        </div>
                        {task.priority === Priority.HIGH && (
                          <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]" />
                        )}
                      </Card>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
