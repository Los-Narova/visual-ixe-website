import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Goal,
  Idea,
  Thought,
  PlanItem,
  DailyReview,
  MemoryAnchor,
  Journey,
  IntelligenceDialogue,
} from '../../types/index.ts';

interface AppDataContextType {
  goals: Goal[];
  ideas: Idea[];
  thoughts: Thought[];
  plans: PlanItem[];
  reviews: DailyReview[];
  memories: MemoryAnchor[];
  journeys: Journey[];
  dialogues: IntelligenceDialogue[];
  addGoal: (goal: Omit<Goal, 'id'>) => void;
  toggleMilestone: (goalId: string, milestoneId: string) => void;
  addIdea: (idea: Omit<Idea, 'id' | 'createdAt'>) => void;
  addThought: (thought: Omit<Thought, 'id' | 'date'>) => void;
  togglePlanItem: (planId: string) => void;
  addPlanItem: (item: Omit<PlanItem, 'id' | 'completed'>) => void;
  submitDailyReview: (review: Omit<DailyReview, 'id' | 'date'>) => void;
  addMemory: (memory: Omit<MemoryAnchor, 'id'>) => void;
  sendIntelligencePrompt: (text: string) => Promise<string>;
}

const INITIAL_GOALS: Goal[] = [
  {
    id: 'g-1',
    title: 'Design Autonomous Thought Synthesis Engine',
    category: 'Creative',
    targetDate: '2026-11-15',
    progress: 75,
    status: 'active',
    milestones: [
      { id: 'm-1', title: 'Define cognitive architecture invariants', completed: true },
      { id: 'm-2', title: 'Establish multi-modal memory grounding', completed: true },
      { id: 'm-3', title: 'Deploy personal reflection feedback loop', completed: true },
      { id: 'm-4', title: 'Interactive voice & spatial counterpart interface', completed: false },
    ],
    contextNote: 'Aligned with core ambition of creating a unified digital Second Self.',
  },
  {
    id: 'g-2',
    title: 'Daily Evening Introspection Discipline',
    category: 'Wellbeing',
    targetDate: '2026-12-31',
    progress: 85,
    status: 'active',
    milestones: [
      { id: 'm-5', title: '21 consecutive days of unhurried review', completed: true },
      { id: 'm-6', title: 'Log cognitive tensions without avoidance', completed: true },
      { id: 'm-7', title: 'Weekly synthesis of philosophical shifts', completed: false },
    ],
    contextNote: 'Cultivating mindfulness through deliberate cognitive capture.',
  },
  {
    id: 'g-3',
    title: 'Publish Treatise on Human Identity in the Machine Age',
    category: 'Philosophy',
    targetDate: '2027-04-01',
    progress: 40,
    status: 'active',
    milestones: [
      { id: 'm-8', title: 'Draft chapter 1: The Mirror and the Double', completed: true },
      { id: 'm-9', title: 'Draft chapter 2: Memory as Intentional Construct', completed: true },
      { id: 'm-10', title: 'Draft chapter 3: Agency in Symbiotic Systems', completed: false },
      { id: 'm-11', title: 'Peer review with digital humanities circles', completed: false },
    ],
    contextNote: 'Consolidating our research from Orbitseize Studios.',
  },
];

const INITIAL_IDEAS: Idea[] = [
  {
    id: 'i-1',
    title: 'Episodic Memory Clustering by Emotional Resonance',
    summary: 'Instead of purely chronological indexing, group personal experiences by core values and emotional clarity.',
    tags: ['Architecture', 'Memory', 'Second Self'],
    status: 'crystallized',
    connectedGoalId: 'g-1',
    createdAt: '2026-10-12',
  },
  {
    id: 'i-2',
    title: 'Silent Reflection Invariants',
    summary: 'A mode where the Second Self doesn’t answer immediately, but holds silent context for 3 hours before presenting a counterpoint.',
    tags: ['Philosophy', 'Focus'],
    status: 'exploring',
    createdAt: '2026-11-04',
  },
  {
    id: 'i-3',
    title: 'Physical Artefact Anchors',
    summary: 'Pairing physical objects with specific memory nodes via NFC or minimal visual markers.',
    tags: ['Physicality', 'Hardware', 'Orbitseize'],
    status: 'raw',
    createdAt: '2026-12-01',
  },
];

const INITIAL_THOUGHTS: Thought[] = [
  {
    id: 't-1',
    title: 'The Illusion of Single-Threaded Identity',
    content: 'We often speak of who we are as a fixed narrative. In practice, our identities are conversations between our past anchors, our current frictions, and the future selves we anticipate.',
    theme: 'Identity & Selfhood',
    date: '2026-12-24',
    tags: ['Identity', 'Psychology', 'Philosophy'],
    depth: 'Core Conviction',
  },
  {
    id: 't-2',
    title: 'Progress Without Velocity',
    content: 'High-speed execution without clarity is just frantic drifting. Real advancement in creative systems requires deliberate periods of zero visible output.',
    theme: 'Execution & Craft',
    date: '2026-12-27',
    tags: ['Productivity', 'Patience'],
    depth: 'Reflection',
  },
];

const INITIAL_PLANS: PlanItem[] = [
  {
    id: 'p-1',
    day: 'Today',
    timeBlock: '09:00 - 11:30',
    title: 'Deep Work: Review Second Self Memory Architecture',
    priority: 'high',
    completed: true,
    moduleAlignment: 'Intelligence / Memory',
  },
  {
    id: 'p-2',
    day: 'Today',
    timeBlock: '14:00 - 15:30',
    title: 'Synthesize feedback on Goal Milestones with Orbitseize design team',
    priority: 'high',
    completed: false,
    moduleAlignment: 'Goals / Journeys',
  },
  {
    id: 'p-3',
    day: 'Today',
    timeBlock: '17:30 - 18:00',
    title: 'Daily Review & Cognitive Energy Logging',
    priority: 'medium',
    completed: false,
    moduleAlignment: 'Reviewer',
  },
];

const INITIAL_REVIEWS: DailyReview[] = [
  {
    id: 'r-1',
    date: 'Yesterday',
    primaryAccomplishment: 'Finalized the five core pillars of VISUAL-IXE and verified seamless public-to-app routing.',
    unresolvedTension: 'Balancing minimal white aesthetics with deep information density without crowding the viewport.',
    mindfulObservation: 'Noticed how calm white backgrounds and deep navy accents create clarity of thought.',
    energyLevel: 4,
    secondSelfObservation: 'Your vitality was disciplined. The resolution around aesthetic harmony directly supported your creative momentum.',
  },
];

const INITIAL_MEMORIES: MemoryAnchor[] = [
  {
    id: 'm-1',
    title: 'The Inception of Orbitseize Studios',
    description: 'A quiet evening in late autumn realizing that technology should not distract human consciousness, but serve as an honest mirror to cultivate depth.',
    category: 'Formative Experience',
    emotionalResonance: 'Transformative',
    year: '2024',
    tags: ['Origin', 'Vision', 'Orbitseize'],
  },
  {
    id: 'm-2',
    title: 'First Coherent Second Self Dialogue',
    description: 'When the system challenged a preconceived assumption about workload and recommended rest, proving it is a partner, not a tool.',
    category: 'Epiphany',
    emotionalResonance: 'Deep',
    year: '2025',
    tags: ['Breakthrough', 'Agency'],
  },
];

const INITIAL_JOURNEYS: Journey[] = [
  {
    id: 'j-1',
    title: 'Architecting the Second Self Ecosystem',
    currentPhase: 'Cognitive Synthesis & Interactive Dialogue',
    overallProgress: 72,
    totalStages: 5,
    currentStage: 4,
    narrative: 'Moving from conceptual sketches and philosophical definitions into a living, responsive counterpart that preserves personal context.',
    lastReflectionDate: '2026-12-28',
  },
  {
    id: 'j-2',
    title: 'Physical & Cognitive Harmony',
    currentPhase: 'Habit Calibration & Daily Rhythm',
    overallProgress: 88,
    totalStages: 4,
    currentStage: 3,
    narrative: 'Aligning physical vitality, sleep depth, and mental clarity with deep creative production windows.',
    lastReflectionDate: '2026-12-26',
  },
];

const INITIAL_DIALOGUES: IntelligenceDialogue[] = [
  {
    id: 'd-1',
    sender: 'user',
    text: 'How should I evaluate the tension between immediate feature delivery and long-term architectural purity?',
    timestamp: '10:14 AM',
  },
  {
    id: 'd-2',
    sender: 'second-self',
    text: 'In our past reflections from October, you noticed that compromises made under perceived urgency often linger for months as cognitive debt. Your core conviction states: "Clarity precedes velocity." Deliver only the essential slice, but make its structural foundation unbreakable.',
    timestamp: '10:15 AM',
    contextPillars: ['Thoughts on Execution', 'Memory: 2024 Founding Insight'],
  },
];

const AppDataContext = createContext<AppDataContextType>({
  goals: INITIAL_GOALS,
  ideas: INITIAL_IDEAS,
  thoughts: INITIAL_THOUGHTS,
  plans: INITIAL_PLANS,
  reviews: INITIAL_REVIEWS,
  memories: INITIAL_MEMORIES,
  journeys: INITIAL_JOURNEYS,
  dialogues: INITIAL_DIALOGUES,
  addGoal: () => {},
  toggleMilestone: () => {},
  addIdea: () => {},
  addThought: () => {},
  togglePlanItem: () => {},
  addPlanItem: () => {},
  submitDailyReview: () => {},
  addMemory: () => {},
  sendIntelligencePrompt: async () => '',
});

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>(() => {
    try {
      const s = localStorage.getItem('vx_goals');
      return s ? JSON.parse(s) : INITIAL_GOALS;
    } catch {
      return INITIAL_GOALS;
    }
  });

  const [ideas, setIdeas] = useState<Idea[]>(() => {
    try {
      const s = localStorage.getItem('vx_ideas');
      return s ? JSON.parse(s) : INITIAL_IDEAS;
    } catch {
      return INITIAL_IDEAS;
    }
  });

  const [thoughts, setThoughts] = useState<Thought[]>(() => {
    try {
      const s = localStorage.getItem('vx_thoughts');
      return s ? JSON.parse(s) : INITIAL_THOUGHTS;
    } catch {
      return INITIAL_THOUGHTS;
    }
  });

  const [plans, setPlans] = useState<PlanItem[]>(() => {
    try {
      const s = localStorage.getItem('vx_plans');
      return s ? JSON.parse(s) : INITIAL_PLANS;
    } catch {
      return INITIAL_PLANS;
    }
  });

  const [reviews, setReviews] = useState<DailyReview[]>(() => {
    try {
      const s = localStorage.getItem('vx_reviews');
      return s ? JSON.parse(s) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [memories, setMemories] = useState<MemoryAnchor[]>(() => {
    try {
      const s = localStorage.getItem('vx_memories');
      return s ? JSON.parse(s) : INITIAL_MEMORIES;
    } catch {
      return INITIAL_MEMORIES;
    }
  });

  const [journeys, setJourneys] = useState<Journey[]>(() => {
    try {
      const s = localStorage.getItem('vx_journeys');
      return s ? JSON.parse(s) : INITIAL_JOURNEYS;
    } catch {
      return INITIAL_JOURNEYS;
    }
  });

  const [dialogues, setDialogues] = useState<IntelligenceDialogue[]>(INITIAL_DIALOGUES);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('vx_goals', JSON.stringify(goals));
  }, [goals]);
  useEffect(() => {
    localStorage.setItem('vx_ideas', JSON.stringify(ideas));
  }, [ideas]);
  useEffect(() => {
    localStorage.setItem('vx_thoughts', JSON.stringify(thoughts));
  }, [thoughts]);
  useEffect(() => {
    localStorage.setItem('vx_plans', JSON.stringify(plans));
  }, [plans]);
  useEffect(() => {
    localStorage.setItem('vx_reviews', JSON.stringify(reviews));
  }, [reviews]);
  useEffect(() => {
    localStorage.setItem('vx_memories', JSON.stringify(memories));
  }, [memories]);

  const addGoal = (goalData: Omit<Goal, 'id'>) => {
    const newGoal: Goal = {
      ...goalData,
      id: `g-${Date.now()}`,
    };
    setGoals((prev) => [newGoal, ...prev]);
  };

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== goalId) return g;
        const updatedMilestones = g.milestones.map((m) =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m
        );
        const completedCount = updatedMilestones.filter((m) => m.completed).length;
        const progress = Math.round((completedCount / updatedMilestones.length) * 100);
        return {
          ...g,
          milestones: updatedMilestones,
          progress,
          status: progress === 100 ? 'completed' : 'active',
        };
      })
    );
  };

  const addIdea = (ideaData: Omit<Idea, 'id' | 'createdAt'>) => {
    const newIdea: Idea = {
      ...ideaData,
      id: `i-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setIdeas((prev) => [newIdea, ...prev]);
  };

  const addThought = (thoughtData: Omit<Thought, 'id' | 'date'>) => {
    const newThought: Thought = {
      ...thoughtData,
      id: `t-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setThoughts((prev) => [newThought, ...prev]);
  };

  const togglePlanItem = (planId: string) => {
    setPlans((prev) =>
      prev.map((p) => (p.id === planId ? { ...p, completed: !p.completed } : p))
    );
  };

  const addPlanItem = (itemData: Omit<PlanItem, 'id' | 'completed'>) => {
    const newPlan: PlanItem = {
      ...itemData,
      id: `p-${Date.now()}`,
      completed: false,
    };
    setPlans((prev) => [...prev, newPlan]);
  };

  const submitDailyReview = (reviewData: Omit<DailyReview, 'id' | 'date'>) => {
    const newReview: DailyReview = {
      ...reviewData,
      id: `r-${Date.now()}`,
      date: 'Today',
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const addMemory = (memoryData: Omit<MemoryAnchor, 'id'>) => {
    const newMem: MemoryAnchor = {
      ...memoryData,
      id: `m-${Date.now()}`,
    };
    setMemories((prev) => [newMem, ...prev]);
  };

  const sendIntelligencePrompt = async (text: string): Promise<string> => {
    const userMsg: IntelligenceDialogue = {
      id: `d-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setDialogues((prev) => [...prev, userMsg]);

    // Construct Second Self response grounded in personal context
    await new Promise((res) => setTimeout(res, 600));

    let reply = `Observing this perspective through your active goals and core convictions: when analyzing "${text.slice(0, 40)}...", remember that alignment with your long-term focus area creates deeper compounding than immediate reactive actions.`;
    
    if (text.toLowerCase().includes('goal') || text.toLowerCase().includes('progress')) {
      reply = `Connecting this to your active goal "${goals[0]?.title || 'Key Objective'}": your progress is currently at ${goals[0]?.progress || 75}%. Staying anchored in your defined milestones prevents fragmented effort.`;
    } else if (text.toLowerCase().includes('thought') || text.toLowerCase().includes('idea')) {
      reply = `In your recent thoughts, you reflected on how deliberate contemplation clarifies execution. Holding this inquiry alongside your core values will reveal the most authentic path forward.`;
    }

    const aiMsg: IntelligenceDialogue = {
      id: `d-${Date.now() + 1}`,
      sender: 'second-self',
      text: reply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      contextPillars: ['Identity Anchors', 'Active Goals', 'Recent Reflections'],
    };

    setDialogues((prev) => [...prev, aiMsg]);
    return reply;
  };

  return (
    <AppDataContext.Provider
      value={{
        goals,
        ideas,
        thoughts,
        plans,
        reviews,
        memories,
        journeys,
        dialogues,
        addGoal,
        toggleMilestone,
        addIdea,
        addThought,
        togglePlanItem,
        addPlanItem,
        submitDailyReview,
        addMemory,
        sendIntelligencePrompt,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  return useContext(AppDataContext);
}
