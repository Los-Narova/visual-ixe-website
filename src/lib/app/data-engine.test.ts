import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAggregateProgress,
  generateSecondSelfGreeting,
  evaluateJourneyHealth,
  synthesizeReviewFeedback,
} from './data-engine.ts';
import { Goal, Journey } from '../../types/index.ts';

test('calculateAggregateProgress calculates correct average from milestones', () => {
  const goals: Goal[] = [
    {
      id: 'g1',
      title: 'Goal 1',
      category: 'Creative',
      targetDate: '2026-12-31',
      progress: 0,
      status: 'active',
      milestones: [
        { id: 'm1', title: 'Phase 1', completed: true },
        { id: 'm2', title: 'Phase 2', completed: true },
      ],
    },
    {
      id: 'g2',
      title: 'Goal 2',
      category: 'Philosophy',
      targetDate: '2026-12-31',
      progress: 0,
      status: 'active',
      milestones: [
        { id: 'm3', title: 'Phase 1', completed: true },
        { id: 'm4', title: 'Phase 2', completed: false },
      ],
    },
  ];

  // Goal 1 is 100%, Goal 2 is 50%, average is 75%
  assert.equal(calculateAggregateProgress(goals), 75);
});

test('calculateAggregateProgress handles empty goals array', () => {
  assert.equal(calculateAggregateProgress([]), 0);
});

test('generateSecondSelfGreeting returns time-appropriate greeting and prompt', () => {
  const morning = generateSecondSelfGreeting('Alex Vance', 9);
  assert.equal(morning.greeting, 'Good morning, Alex');
  assert.ok(morning.perspectivePrompt.length > 10);

  const afternoon = generateSecondSelfGreeting('Elena Rostov', 14);
  assert.equal(afternoon.greeting, 'Good afternoon, Elena');

  const evening = generateSecondSelfGreeting('Marcus', 21);
  assert.equal(evening.greeting, 'Good evening, Marcus');
});

test('evaluateJourneyHealth calculates milestone progression', () => {
  const journey: Journey = {
    id: 'j1',
    title: 'Cognitive Architecture Evolution',
    currentPhase: 'Deep Introspection',
    overallProgress: 60,
    totalStages: 4,
    currentStage: 2,
    narrative: 'Testing progression',
    lastReflectionDate: '2026-12-28',
  };

  const health = evaluateJourneyHealth(journey);
  assert.equal(health.isAhead, true);
  assert.equal(health.phaseLabel, 'Stage 2 of 4: Deep Introspection');
});

test('synthesizeReviewFeedback generates reflective perspective', () => {
  const emptyFeedback = synthesizeReviewFeedback('', '', 3);
  assert.ok(emptyFeedback.includes('observing quietly'));

  const richFeedback = synthesizeReviewFeedback('Published Second Self architecture', 'Uncertainty regarding user agency', 4);
  assert.ok(richFeedback.includes('vitality is strong'));
  assert.ok(richFeedback.includes('Published Second Self'));
});
