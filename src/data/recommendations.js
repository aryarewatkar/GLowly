export const FOCUS_AREAS = [
  {
    id: 'health',
    label: 'Health & Fitness',
    subtitle: 'Workouts, hydration, energy',
    category: 'Health',
    tip: {
      title: 'Move Gently Every Day',
      description:
        'Even 15–20 minutes of brisk walking or stretching boosts circulation, mood, and afternoon focus.',
    },
    tasks: [
      { title: '20 min brisk walk', category: 'Health', timeEstimate: '20 min' },
      { title: '10 min stretching', category: 'Health', timeEstimate: '10 min' },
    ],
  },
  {
    id: 'self-care',
    label: 'Self Care',
    subtitle: 'Relaxation, me-time, sleep',
    category: 'Mind',
    tip: {
      title: 'Protect Your Wind-Down Hour',
      description:
        'Dimming lights and stepping away from screens 30 minutes before bed helps your mind rest deeply.',
    },
    tasks: [
      { title: 'Read 10 pages before bed', category: 'Mind', timeEstimate: '15 min' },
      { title: 'No screens 30 min before sleep', category: 'Mind', timeEstimate: '30 min' },
    ],
  },
  {
    id: 'diet',
    label: 'Diet & Nutrition',
    subtitle: 'Healthy meals, water intake, mindful eating',
    category: 'Health',
    tip: {
      title: 'Nourish Steady Energy',
      description:
        'Pairing protein with fiber at breakfast keeps blood sugar balanced and prevents mid-morning fatigue.',
    },
    tasks: [
      { title: 'Eat a protein-rich breakfast', category: 'Health', timeEstimate: '15 min' },
      { title: 'Drink 2.5L water', category: 'Health', timeEstimate: 'All day' },
    ],
  },
  {
    id: 'mindfulness',
    label: 'Mindfulness',
    subtitle: 'Stress relief, meditation, mood',
    category: 'Mind',
    tip: {
      title: 'Pause & Reset Your Breath',
      description:
        'Three slow, intentional breaths between tasks lower cortisol and bring you back to the present.',
    },
    tasks: [
      { title: '5 min guided breathing meditation', category: 'Mind', timeEstimate: '5 min' },
      { title: 'Write 3 gratitude notes', category: 'Mind', timeEstimate: '5 min' },
    ],
  },
  {
    id: 'study',
    label: 'Study Focus',
    subtitle: 'Productivity, study breaks, planners',
    category: 'Mind',
    tip: {
      title: 'Work in Calm Sprints',
      description:
        'Use 25-minute Pomodoro blocks followed by a 5-minute stretch break to retain more with less burnout.',
    },
    tasks: [
      { title: 'Complete 2 focused Pomodoro study blocks', category: 'Mind', timeEstimate: '50 min' },
      { title: 'Plan top 3 priorities for tomorrow', category: 'Mind', timeEstimate: '10 min' },
    ],
  },
  {
    id: 'beauty',
    label: 'Skin & Beauty',
    subtitle: 'Skincare routine, glow habits',
    category: 'Beauty',
    tip: {
      title: 'Consistency Beats Complexity',
      description:
        'A gentle cleanser, hydrating serum, and daily SPF are the foundation of healthy, glowing skin.',
    },
    tasks: [
      { title: 'Morning cleanse, moisturizer & SPF', category: 'Beauty', timeEstimate: '5 min' },
      { title: 'Evening double cleanse & lip mask', category: 'Beauty', timeEstimate: '10 min' },
    ],
  },
];

export function getRecommendationsForFocusAreas(focusAreaIds = []) {
  const selected = FOCUS_AREAS.filter((area) => focusAreaIds.includes(area.id));
  const fallback = selected.length > 0 ? selected : FOCUS_AREAS.slice(0, 2);

  return {
    tips: fallback.map((area) => ({
      focusId: area.id,
      focusLabel: area.label,
      ...area.tip,
    })),
    tasks: fallback.flatMap((area) =>
      area.tasks.map((t) => ({
        ...t,
        focusId: area.id,
        focusLabel: area.label,
      }))
    ),
  };
}
