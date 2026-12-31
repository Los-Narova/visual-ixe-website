export interface User {
  id: string;
  fullName: string;
  email: string;
  username?: string;
  avatarUrl?: string;
  emailVerified: boolean;
  createdAt: string;
  role?: 'user' | 'founder';
  bio?: string;
  focusArea?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export type ModuleType =
  | 'dashboard'
  | 'intelligence'
  | 'goals'
  | 'ideas'
  | 'thoughts'
  | 'planner'
  | 'reviewer'
  | 'memory'
  | 'journeys'
  | 'profile'
  | 'settings';

export interface Goal {
  id: string;
  title: string;
  category: 'Personal' | 'Career' | 'Creative' | 'Wellbeing' | 'Philosophy';
  targetDate: string;
  progress: number; // 0 to 100
  status: 'active' | 'completed' | 'paused';
  milestones: { id: string; title: string; completed: boolean }[];
  contextNote?: string;
}

export interface Idea {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  status: 'raw' | 'exploring' | 'crystallized' | 'integrated';
  connectedGoalId?: string;
  createdAt: string;
}

export interface Thought {
  id: string;
  title: string;
  content: string;
  theme: string;
  date: string;
  tags: string[];
  depth: 'Observation' | 'Reflection' | 'Core Conviction';
}

export interface PlanItem {
  id: string;
  day: string;
  timeBlock: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  moduleAlignment: string;
}

export interface DailyReview {
  id: string;
  date: string;
  primaryAccomplishment: string;
  unresolvedTension: string;
  mindfulObservation: string;
  energyLevel: 1 | 2 | 3 | 4 | 5;
  secondSelfObservation: string;
}

export interface MemoryAnchor {
  id: string;
  title: string;
  description: string;
  category: 'Formative Experience' | 'Epiphany' | 'Relationship' | 'Milestone';
  emotionalResonance: 'High' | 'Deep' | 'Transformative';
  year: string;
  tags: string[];
}

export interface Journey {
  id: string;
  title: string;
  currentPhase: string;
  overallProgress: number;
  totalStages: number;
  currentStage: number;
  narrative: string;
  lastReflectionDate: string;
}

export interface IntelligenceDialogue {
  id: string;
  sender: 'user' | 'second-self';
  text: string;
  timestamp: string;
  contextPillars?: string[];
}
