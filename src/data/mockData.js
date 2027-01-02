export const MOCK_USER = {
  id: 'usr_glowly_01',
  fullName: 'Aria Vance',
  email: 'aria@glowly.app',
  bio: 'Dream Big • Study Hard • Stay Happy',
  avatarUrl: '',
  streakDays: 5,
  gender: 'Prefer not to say',
  waterGoalMl: 3000,
  wakeTime: '08:00',
  sleepTime: '22:30',
  alarmTone: 'lofi_sparkle',
};

export const DEFAULT_ROUTINE_ITEMS = [
  {
    id: 'r1',
    title: 'Breakfast',
    timeStr: '08:30',
    alarmEnabled: true,
    doneDate: null,
    category: 'Nutrition',
    intervalHours: null,
  },
  {
    id: 'r2',
    title: 'Water Reminder',
    timeStr: '10:00',
    alarmEnabled: true,
    doneDate: null,
    category: 'Hydration',
    intervalHours: 2,
  },
  {
    id: 'r3',
    title: 'Lunch',
    timeStr: '13:30',
    alarmEnabled: true,
    doneDate: null,
    category: 'Nutrition',
    intervalHours: null,
  },
  {
    id: 'r4',
    title: 'Evening Snack / Walk',
    timeStr: '17:30',
    alarmEnabled: true,
    doneDate: null,
    category: 'Movement',
    intervalHours: null,
  },
  {
    id: 'r5',
    title: 'Dinner',
    timeStr: '20:30',
    alarmEnabled: true,
    doneDate: null,
    category: 'Nutrition',
    intervalHours: null,
  },
  {
    id: 'r6',
    title: 'Sleep / Wind-down',
    timeStr: '22:30',
    alarmEnabled: true,
    doneDate: null,
    category: 'Sleep',
    intervalHours: null,
  },
];

export const DAILY_QUOTES = [
  'Take care of yourself, you deserve it',
  'Small daily habits create big peaceful changes',
  'Be gentle with yourself — you are doing your best',
  'Bloom at your own pace, every day counts',
];

export const MOOD_OPTIONS = [
  {
    key: 'Happy',
    label: 'Happy',
    emoji: '😊',
    score: 5,
    vibeText: 'Radiant & Joyful — Keep shining!',
    bgClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    key: 'Calm',
    label: 'Calm',
    emoji: '😌',
    score: 4,
    vibeText: 'Calm & Focused — Keep going!',
    bgClass: 'bg-purple-50 text-[#7B4CE2] border-purple-200',
  },
  {
    key: 'Okay',
    label: 'Okay',
    emoji: '🙂',
    score: 3,
    vibeText: 'Steady & Balanced — One step at a time',
    bgClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    key: 'Sad',
    label: 'Sad',
    emoji: '😔',
    score: 2,
    vibeText: 'Soft & Reflective — Be extra kind to yourself',
    bgClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    key: 'Stressed',
    label: 'Stressed',
    emoji: '😣',
    score: 1,
    vibeText: 'Take a deep breath — Pause and reset',
    bgClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
];

export const INITIAL_WEEKLY_MOODS = [
  { id: 'm1', day: 'Mon', moodKey: 'Happy', score: 5, note: 'Started the week with a morning walk!', date: 'Dec 22' },
  { id: 'm2', day: 'Tue', moodKey: 'Calm', score: 4, note: 'Focused deep work session.', date: 'Dec 23' },
  { id: 'm3', day: 'Wed', moodKey: 'Happy', score: 5, note: 'Coffee with a friend & finished notes.', date: 'Dec 24' },
  { id: 'm4', day: 'Thu', moodKey: 'Okay', score: 3, note: 'A little tired, took an early rest.', date: 'Dec 25' },
  { id: 'm5', day: 'Fri', moodKey: 'Happy', score: 5, note: 'Productive day and evening skincare!', date: 'Dec 26' },
  { id: 'm6', day: 'Sat', moodKey: 'Happy', score: 5, note: 'Relaxed weekend reading.', date: 'Dec 27' },
  { id: 'm7', day: 'Sun', moodKey: 'Calm', score: 4, note: 'Peaceful Sunday planning.', date: 'Dec 28' },
];

export const WEEKLY_WELLNESS_TREND = [
  { day: 'Mon', wellness: 60 },
  { day: 'Tue', wellness: 68 },
  { day: 'Wed', wellness: 72 },
  { day: 'Thu', wellness: 65 },
  { day: 'Fri', wellness: 80 },
  { day: 'Sat', wellness: 85 },
  { day: 'Sun', wellness: 75 },
];

export const INITIAL_TASKS = [
  {
    id: 't1',
    title: 'Drink 2L of water with lemon',
    category: 'Health',
    completed: true,
    timeEstimate: 'All day',
  },
  {
    id: 't2',
    title: '10-minute morning breathwork & stretch',
    category: 'Mind',
    completed: true,
    timeEstimate: '10 min',
  },
  {
    id: 't3',
    title: 'Evening lavender skincare & SPF',
    category: 'Beauty',
    completed: true,
    timeEstimate: '15 min',
  },
  {
    id: 't4',
    title: 'Read 15 pages before sleep',
    category: 'Mind',
    completed: true,
    timeEstimate: '20 min',
  },
  {
    id: 't5',
    title: '20-minute outdoor sunlight walk',
    category: 'Health',
    completed: true,
    timeEstimate: '20 min',
  },
  {
    id: 't6',
    title: 'Review study flashcards & notes',
    category: 'Mind',
    completed: true,
    timeEstimate: '30 min',
  },
  {
    id: 't7',
    title: 'Hydrating lip mask & hand cream',
    category: 'Beauty',
    completed: false,
    timeEstimate: '5 min',
  },
  {
    id: 't8',
    title: 'Prepare healthy overnight oats',
    category: 'Health',
    completed: false,
    timeEstimate: '10 min',
  },
];

export const INITIAL_JOURNALS = [
  {
    id: 'j1',
    title: 'Slow Sunday Reset',
    body: 'Spent the morning organizing my desk, lighting a lavender candle, and mapping out gentle goals for the week ahead. Feeling grounded and ready.',
    date: 'Dec 28, 2026',
    moodTag: 'Calm',
  },
  {
    id: 'j2',
    title: 'Grateful for Little Wins',
    body: 'Finished my study sprint ahead of schedule and had time for a long walk in the park. Reminding myself that consistency beats perfection.',
    date: 'Dec 26, 2026',
    moodTag: 'Happy',
  },
  {
    id: 'j3',
    title: 'Midweek Check-In',
    body: 'Felt a bit overwhelmed mid-afternoon, so I stepped away from screens for 15 minutes and drank herbal tea. Instant clarity.',
    date: 'Dec 24, 2026',
    moodTag: 'Okay',
  },
];

export const EXPLORE_ITEMS = [
  {
    id: 'e1',
    category: 'Health Tips',
    title: 'Hydration & Energy Rhythm',
    description: 'Start your morning with 300ml of water before caffeine to support focus and skin glow.',
    tag: '3 min read',
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    id: 'e2',
    category: 'Mindfulness',
    title: '4-7-8 Calming Breath',
    description: 'Inhale for 4 seconds, hold for 7, and exhale slowly for 8 to quiet a busy mind.',
    tag: '5 min practice',
    accent: 'bg-purple-50 text-[#7B4CE2]',
  },
  {
    id: 'e3',
    category: 'Beauty',
    title: 'Barrier-First Night Routine',
    description: 'Gentle cleanser, hydrating hyaluronic mist, and ceramide cream for rested morning skin.',
    tag: 'Evening care',
    accent: 'bg-pink-50 text-pink-700',
  },
  {
    id: 'e4',
    category: 'Health Tips',
    title: '20-20-20 Eye Relief Rule',
    description: 'Every 20 minutes of study, look at something 20 feet away for 20 seconds.',
    tag: 'Desk wellness',
    accent: 'bg-sky-50 text-sky-700',
  },
  {
    id: 'e5',
    category: 'Mindfulness',
    title: '3 Things Gratitude Prompt',
    description: 'Write down three small moments from today that made you smile or feel at ease.',
    tag: 'Journaling',
    accent: 'bg-amber-50 text-amber-700',
  },
  {
    id: 'e6',
    category: 'Beauty',
    title: 'Silk Pillowcase & Scalp Massage',
    description: 'Two minutes of gentle fingertip massage before bed relieves tension and boosts circulation.',
    tag: 'Self-care ritual',
    accent: 'bg-violet-50 text-violet-700',
  },
];

export const INITIAL_STUDY_PLANNER = [
  { id: 'sp1', title: 'Review lecture summary (25 min Pomodoro)', done: true },
  { id: 'sp2', title: 'Complete practice quiz & highlight gaps', done: false },
  { id: 'sp3', title: 'Organize tomorrow’s top 3 priorities', done: false },
];
