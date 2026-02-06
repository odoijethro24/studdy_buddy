
import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from './store';
import Onboarding from './screens/Onboarding';
import Dashboard from './screens/Dashboard';
import Subjects from './screens/Subjects';
import Tasks from './screens/Tasks';
import Timer from './screens/Timer';
import HappyCorner from './screens/HappyCorner';
import Profile from './screens/Profile';
import Timetable from './screens/Timetable';
import { Home, Book, CheckSquare, Clock, Heart, User, Calendar } from 'lucide-react';

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const navItems = [
    { path: '/', icon: <Home size={22} />, label: 'Home' },
    { path: '/subjects', icon: <Book size={22} />, label: 'Subjects' },
    { path: '/tasks', icon: <CheckSquare size={22} />, label: 'Tasks' },
    { path: '/timetable', icon: <Calendar size={22} />, label: 'Sched' },
    { path: '/timer', icon: <Clock size={22} />, label: 'Timer' },
    { path: '/profile', icon: <User size={22} />, label: 'Me' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#0B1020] border-t border-gray-100 dark:border-white/5 flex justify-around items-center py-3 pb-6 shadow-lg z-50">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive ? 'text-gray-900 dark:text-white' : 'text-gray-400'
            }`}
          >
            <div className={`p-1 rounded-xl ${isActive ? 'bg-gray-50 dark:bg-white/10' : ''}`}>
              {item.icon}
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

const ProtectedLayout = ({ children }: { children?: React.ReactNode }) => {
  const hasOnboarding = useStore((state) => state.profile.hasCompletedOnboarding);
  const checkStreak = useStore((state) => state.checkStreak);

  useEffect(() => {
    checkStreak();
  }, [checkStreak]);

  if (!hasOnboarding) {
    return <Navigate to="/onboarding" />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#050810] max-w-md mx-auto relative shadow-2xl overflow-hidden h-screen">
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {children}
      </div>
      <BottomNav />
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={<ProtectedLayout><Dashboard /></ProtectedLayout>} />
        <Route path="/subjects" element={<ProtectedLayout><Subjects /></ProtectedLayout>} />
        <Route path="/tasks" element={<ProtectedLayout><Tasks /></ProtectedLayout>} />
        <Route path="/timetable" element={<ProtectedLayout><Timetable /></ProtectedLayout>} />
        <Route path="/timer" element={<ProtectedLayout><Timer /></ProtectedLayout>} />
        <Route path="/happy" element={<ProtectedLayout><HappyCorner /></ProtectedLayout>} />
        <Route path="/profile" element={<ProtectedLayout><Profile /></ProtectedLayout>} />
      </Routes>
    </Router>
  );
};

export default App;
