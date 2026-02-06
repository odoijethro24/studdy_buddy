
export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum Tone {
  GENTLE = 'GENTLE',
  ENERGETIC = 'ENERGETIC',
  FIRM = 'FIRM'
}

export enum StudyWindow {
  MORNING = 'MORNING',
  AFTERNOON = 'AFTERNOON',
  EVENING = 'EVENING'
}

export enum SchoolClass {
  S1 = 'S.1',
  S2 = 'S.2',
  S3 = 'S.3',
  S4 = 'S.4',
  S5 = 'S.5',
  S6 = 'S.6'
}

export enum AppTheme {
  DEFAULT = 'default',
  DARK = 'dark',
  CALM = 'calm',
  HIGH_CONTRAST = 'high_contrast'
}

export interface SubTask {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  uri: string;
  type: 'image' | 'pdf' | 'document';
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
  order: number;
  isCompulsory?: boolean;
}

export interface Task {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  priority: Priority;
  duration: number; 
  dueDate: string;
  isCompleted: boolean;
  completedAt?: string;
  subTasks: SubTask[];
  attachments: Attachment[];
}

export interface TimetableBlock {
  id: string;
  day: number;
  startTime: string;
  endTime: string;
  subjectId: string;
  type: 'CLASS' | 'REVISION' | 'EXAM';
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface UserProfile {
  fullName: string;
  schoolClass: SchoolClass;
  studyWindow: StudyWindow;
  favoriteSubjects: string[];
  pomodoroLength: number;
  tone: Tone;
  sweetMemo: string;
  xp: number;
  level: number;
  streak: number;
  lastActive: string;
  hasCompletedOnboarding: boolean;
  energyLevel: number;
  language: 'en' | 'fr';
  theme: AppTheme;
  reduceMotion: boolean;
  fontSize: number; 
  unebExamMode: boolean;
}

export interface AppState {
  profile: UserProfile;
  subjects: Subject[];
  tasks: Task[];
  timetable: TimetableBlock[];
  badges: Badge[];
  memos: string[];
}
