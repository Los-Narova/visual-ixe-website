import { Goal, DailyReview, Journey } from '../../types/index.ts';

/**
 * Calculates aggregate goal completion percentage based on milestone items or manual progress
 */
export function calculateAggregateProgress(goals: Goal[]): number {
  if (!goals || goals.length === 0) return 0;
  const total = goals.reduce((acc, goal) => {
    if (goal.milestones && goal.milestones.length > 0) {
      const completed = goal.milestones.filter(m => m.completed).length;
      return acc + (completed / goal.milestones.length) * 100;
    }
    return acc + (goal.progress || 0);
  }, 0);
  return Math.round(total / goals.length);
}

/**
 * Formats a tailored greeting from the Second Self based on local hour and user's focus
 */
export function generateSecondSelfGreeting(
  userName: string,
  hour: number = new Date().getHours()
): { greeting: string; perspectivePrompt: string } {
  const firstName = userName ? userName.split(' ')[0] : 'Companion';

  if (hour < 12) {
    return {
      greeting: `Good morning, ${firstName}`,
      perspectivePrompt: 'What fundamental intention will ground your focus today?',
    };
  } else if (hour < 18) {
    return {
      greeting: `Good afternoon, ${firstName}`,
      perspectivePrompt: 'How are your actions aligning with your core convictions today?',
    };
  } else {
    return {
      greeting: `Good evening, ${firstName}`,
      perspectivePrompt: 'What insight from today would you like to anchor into memory?',
    };
  }
}

/**
 * Computes Journey phase descriptor and status string
 */
export function evaluateJourneyHealth(journey: Journey): {
  isAhead: boolean;
  phaseLabel: string;
} {
  const stageRatio = journey.totalStages > 0 ? (journey.currentStage / journey.totalStages) * 100 : 0;
  return {
    isAhead: journey.overallProgress >= stageRatio,
    phaseLabel: `Stage ${journey.currentStage} of ${journey.totalStages}: ${journey.currentPhase}`,
  };
}

/**
 * Synthesizes Second Self contextual feedback for a daily reflection
 */
export function synthesizeReviewFeedback(
  accomplishment: string,
  tension: string,
  energy: number
): string {
  if (!accomplishment.trim() && !tension.trim()) {
    return 'Your Second Self is observing quietly. Reflecting on even a small moment creates clarity.';
  }

  const energyNote = energy >= 4
    ? 'Your vitality is strong.'
    : energy <= 2
    ? 'Notice the cognitive tax you carried today.'
    : 'A balanced cognitive rhythm.';

  if (tension.trim()) {
    return `${energyNote} While "${accomplishment.slice(0, 50)}..." progressed, the tension around "${tension.slice(0, 50)}..." reveals where your values are being tested. Give it deliberate space tomorrow.`;
  }

  return `${energyNote} Advancing "${accomplishment.slice(0, 50)}..." reinforces your core direction.`;
}
