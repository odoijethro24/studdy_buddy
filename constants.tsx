
import React from 'react';
import { 
  BookOpen, Calculator, FlaskConical, Globe, Palette, 
  Laptop, Languages, Brain, Zap, Target, Beaker, Landmark
} from 'lucide-react';
import { SchoolClass } from './types';

export const COLORS = [
  '#0D9488', // Teal
  '#F43F5E', // Coral/Rose
  '#0B1020', // Graphite
  '#14B8A6', // Bright Teal
  '#FB7185', // Soft Coral
  '#374151', // Dark Gray
];

export const ICONS = [
  { name: 'book', component: <BookOpen size={20} /> },
  { name: 'math', component: <Calculator size={20} /> },
  { name: 'science', component: <FlaskConical size={20} /> },
  { name: 'globe', component: <Globe size={20} /> },
  { name: 'art', component: <Palette size={20} /> },
  { name: 'tech', component: <Laptop size={20} /> },
  { name: 'lang', component: <Languages size={20} /> },
  { name: 'target', component: <Target size={20} /> },
  { name: 'idea', component: <Brain size={20} /> },
  { name: 'history', component: <Landmark size={20} /> },
  { name: 'bio', component: <Beaker size={20} /> },
];

export const O_LEVEL_COMPULSORY = [
  { name: 'Mathematics', color: '#0D9488', icon: 'math', isCompulsory: true },
  { name: 'English Language', color: '#0B1020', icon: 'lang', isCompulsory: true },
  { name: 'Physics', color: '#14B8A6', icon: 'science', isCompulsory: true },
  { name: 'Chemistry', color: '#F43F5E', icon: 'science', isCompulsory: true },
  { name: 'Biology', color: '#0D9488', icon: 'bio', isCompulsory: true },
  { name: 'Geography', color: '#F43F5E', icon: 'globe', isCompulsory: true },
  { name: 'History', color: '#374151', icon: 'history', isCompulsory: true },
];

export const A_LEVEL_COMPULSORY = [
  { name: 'General Paper (GP)', color: '#374151', icon: 'book', isCompulsory: true },
];

export const CLASS_SUBJECT_TEMPLATES: Record<SchoolClass, any[]> = {
  [SchoolClass.S1]: [...O_LEVEL_COMPULSORY, { name: 'Kiswahili', color: '#0D9488', icon: 'lang' }, { name: 'ICT', color: '#0B1020', icon: 'tech' }],
  [SchoolClass.S2]: [...O_LEVEL_COMPULSORY, { name: 'Kiswahili', color: '#0D9488', icon: 'lang' }, { name: 'ICT', color: '#0B1020', icon: 'tech' }],
  [SchoolClass.S3]: [...O_LEVEL_COMPULSORY, { name: 'Commerce', color: '#0B1020', icon: 'target' }],
  [SchoolClass.S4]: [...O_LEVEL_COMPULSORY, { name: 'Literature', color: '#0B1020', icon: 'book' }],
  [SchoolClass.S5]: [...A_LEVEL_COMPULSORY, { name: 'Pure Maths', color: '#0D9488', icon: 'math' }, { name: 'Economics', color: '#0B1020', icon: 'target' }, { name: 'Physics', color: '#14B8A6', icon: 'science' }],
  [SchoolClass.S6]: [...A_LEVEL_COMPULSORY, { name: 'Pure Maths', color: '#0D9488', icon: 'math' }, { name: 'Biology', color: '#0D9488', icon: 'bio' }, { name: 'Chemistry', color: '#F43F5E', icon: 'science' }],
};

export const HAPPY_ACTIVITIES = [
  { id: '1', title: 'Gratitude Scan', desc: 'Name 3 things you are grateful for today.' },
  { id: '2', title: 'Five-Finger Breathing', desc: 'Inhale as you trace up, exhale as you trace down.' },
  { id: '3', title: 'Future Self Note', desc: 'Imagine your graduation day. What do you say to yourself?' },
  { id: '4', title: 'Brain Break', desc: 'Drink a glass of water and look at something green for 60 seconds.' },
  { id: '5', title: 'Quick Stretch', desc: 'Reach for the sky for 15 seconds!' }
];

export const AFFIRMATIONS = [
  "I am capable and focused.", "I learn something new every day.",
  "My hard work is paying off.", "I am a successful student.",
  "I have the power to create my future."
];
