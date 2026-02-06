
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppState, Priority, Tone, StudyWindow, UserProfile, Subject, Task, Badge, SchoolClass, AppTheme, TimetableBlock } from './types';
import { CLASS_SUBJECT_TEMPLATES } from './constants';

/**
 * Perfection Pass: Robust State Management
 * Ensures that class migrations don't orphan tasks or timetable blocks.
 */

interface StudyBuddyStore extends AppState {
  updateProfile: (updates: Partial<UserProfile>) => void;
  initializeForClass: (selectedClass: SchoolClass) => void;
  changeClass: (newClass: SchoolClass) => void;
  addSubject: (subject: Omit<Subject, 'id' | 'order'>) => void;
  deleteSubject: (id: string) => void;
  addTask: (task: Omit<Task, 'id' | 'isCompleted' | 'subTasks' | 'attachments'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  toggleSubTask: (taskId: string, subTaskId: string) => void;
  addXP: (amount: number) => void;
  checkStreak: () => void;
  addMemo: (memo: string) => void;
  calculateEnergy: () => void;
  addTimetableBlock: (block: Omit<TimetableBlock, 'id'>) => void;
  removeTimetableBlock: (id: string) => void;
  clearTimetable: () => void;
}

export const useStore = create<StudyBuddyStore>()(
  persist(
    (set, get) => ({
      profile: {
        fullName: '',
        schoolClass: SchoolClass.S3,
        studyWindow: StudyWindow.AFTERNOON,
        favoriteSubjects: [],
        pomodoroLength: 25,
        tone: Tone.GENTLE,
        sweetMemo: 'Focus on the stars!',
        xp: 0,
        level: 1,
        streak: 0,
        lastActive: new Date().toISOString(),
        hasCompletedOnboarding: false,
        energyLevel: 80,
        language: 'en',
        theme: AppTheme.DEFAULT,
        reduceMotion: false,
        fontSize: 2,
        unebExamMode: false
      },
      subjects: [],
      tasks: [],
      timetable: [],
      badges: [
        { id: '1', name: 'Early Bird', description: 'Complete 5 morning tasks', icon: 'Sun' },
        { id: '2', name: 'Streak Starter', description: 'Maintain a 3-day streak', icon: 'Zap' },
        { id: '3', name: 'Master Mind', description: 'Complete 10 tasks in one subject', icon: 'Brain' },
      ],
      memos: [],

      updateProfile: (updates) => set((state) => ({
        profile: { ...state.profile, ...updates }
      })),

      initializeForClass: (selectedClass) => {
        const templates = CLASS_SUBJECT_TEMPLATES[selectedClass] || [];
        const subjects: Subject[] = templates.map((t, idx) => ({
          ...t,
          id: Math.random().toString(36).substr(2, 9),
          order: idx
        }));
        set({ subjects, tasks: [], timetable: [], memos: [] });
      },

      changeClass: (newClass) => {
        const state = get();
        const oldClass = state.profile.schoolClass;
        
        const isOLevel = (c: SchoolClass) => ['S.1', 'S.2', 'S.3', 'S.4'].includes(c);
        const wasOLevel = isOLevel(oldClass);
        const willBeOLevel = isOLevel(newClass);

        let finalSubjects = [...state.subjects];

        if (wasOLevel !== willBeOLevel) {
          const newTemplates = CLASS_SUBJECT_TEMPLATES[newClass];
          
          // Clear old compulsory subjects but keep electives (user might want to transition them)
          finalSubjects = state.subjects.filter(s => !s.isCompulsory);
          
          newTemplates.filter(t => t.isCompulsory).forEach((t) => {
             const exists = finalSubjects.find(fs => fs.name.toLowerCase() === t.name.toLowerCase());
             if (!exists) {
               finalSubjects.push({
                 ...t,
                 id: Math.random().toString(36).substr(2, 9),
                 order: finalSubjects.length
               });
             } else {
               exists.isCompulsory = true; 
             }
          });
        }

        const validSubjectIds = new Set(finalSubjects.map(s => s.id));

        set((state) => ({
          profile: { ...state.profile, schoolClass: newClass },
          subjects: finalSubjects,
          // Precision: Filter out tasks/timetable blocks for subjects that no longer exist
          tasks: state.tasks.filter(t => validSubjectIds.has(t.subjectId)),
          timetable: state.timetable.filter(b => validSubjectIds.has(b.subjectId))
        }));
      },

      addSubject: (subject) => set((state) => ({
        subjects: [...state.subjects, { ...subject, id: Math.random().toString(36).substr(2, 9), order: state.subjects.length }]
      })),

      deleteSubject: (id) => set((state) => ({
        subjects: state.subjects.filter((s) => s.id !== id),
        tasks: state.tasks.filter((t) => t.subjectId !== id),
        timetable: state.timetable.filter((b) => b.subjectId !== id)
      })),

      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, { 
          ...task, 
          id: Math.random().toString(36).substr(2, 9), 
          isCompleted: false,
          subTasks: [],
          attachments: []
        }]
      })),

      toggleTask: (id) => set((state) => {
        const tasks = state.tasks.map((t) => 
          t.id === id ? { 
            ...t, 
            isCompleted: !t.isCompleted, 
            completedAt: !t.isCompleted ? new Date().toISOString() : undefined 
          } : t
        );
        const task = tasks.find(t => t.id === id);
        
        let xpGain = 0;
        if (task?.isCompleted) {
          xpGain = task.priority === Priority.HIGH ? 30 : 20;
        }

        const newXP = state.profile.xp + xpGain;
        const newLevel = Math.floor(newXP / 100) + 1;

        return { 
          tasks,
          profile: { ...state.profile, xp: newXP, level: newLevel }
        };
      }),

      toggleSubTask: (taskId, subTaskId) => set((state) => ({
        tasks: state.tasks.map(t => t.id === taskId ? {
          ...t,
          subTasks: t.subTasks.map(st => st.id === subTaskId ? { ...st, isCompleted: !st.isCompleted } : st)
        } : t)
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id)
      })),

      addXP: (amount) => set((state) => {
        const newXP = state.profile.xp + amount;
        const newLevel = Math.floor(newXP / 100) + 1;
        return { 
          profile: { ...state.profile, xp: newXP, level: newLevel } 
        };
      }),

      checkStreak: () => set((state) => {
        const today = new Date().toDateString();
        const lastActiveDate = new Date(state.profile.lastActive).toDateString();
        if (today === lastActiveDate) return state;
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        let newStreak = lastActiveDate === yesterday.toDateString() ? state.profile.streak + 1 : 1;
        return {
          profile: { ...state.profile, streak: newStreak, lastActive: new Date().toISOString() }
        };
      }),

      addMemo: (memo) => set((state) => ({
        memos: [memo, ...state.memos].slice(0, 50)
      })),

      calculateEnergy: () => set((state) => {
        const hour = new Date().getHours();
        const window = state.profile.studyWindow;
        let energy = 50;
        if (window === StudyWindow.MORNING && hour >= 6 && hour < 12) energy = 90;
        else if (window === StudyWindow.AFTERNOON && hour >= 12 && hour < 18) energy = 95;
        else if (window === StudyWindow.EVENING && hour >= 18 && hour < 23) energy = 85;
        return { profile: { ...state.profile, energyLevel: energy } };
      }),

      addTimetableBlock: (block) => set((state) => ({
        timetable: [...state.timetable, { ...block, id: Math.random().toString(36).substr(2, 9) }]
      })),

      removeTimetableBlock: (id) => set((state) => ({
        timetable: state.timetable.filter(b => b.id !== id)
      })),

      clearTimetable: () => set({ timetable: [] })
    }),
    {
      name: 'study-buddy-storage-vfinal',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
