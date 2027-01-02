import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bell,
  Smile,
  HeartPulse,
  GraduationCap,
  Sparkles,
  ChevronRight,
  Flame,
  Plus,
  Check,
  Lightbulb,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProgressRing from '../components/ProgressRing';
import WellnessAreaChart from '../components/WellnessAreaChart';
import { WEEKLY_WELLNESS_TREND } from '../data/mockData';
import { getRecommendationsForFocusAreas } from '../data/recommendations';
import InstallPWAButton from '../components/InstallPWAButton';
import HydrationCard from '../components/HydrationCard';
import CycleCareCard from '../components/CycleCareCard';

const QUICK_ACTIONS = [
  {
    title: 'Track Mood',
    subtitle: 'Check in today',
    icon: Smile,
    to: '/mood',
    iconBg: 'bg-[#EAE0FF] text-[#7B4CE2]',
  },
  {
    title: 'Health Tips',
    subtitle: 'Daily habits',
    icon: HeartPulse,
    to: '/explore?cat=Health%20Tips',
    iconBg: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Study Planner',
    subtitle: 'Focus checklist',
    icon: GraduationCap,
    to: '/explore?cat=Study%20Planner',
    iconBg: 'bg-sky-50 text-sky-600',
  },
  {
    title: 'Self Care',
    subtitle: 'Your routines',
    icon: Sparkles,
    to: '/self-care',
    iconBg: 'bg-pink-50 text-pink-600',
  },
];

export default function Home() {
  const {
    user,
    dailyQuote,
    currentMood,
    wellnessScore,
    completedTasksCount,
    tasks,
    addTask,
  } = useApp();
  const navigate = useNavigate();
  const [showNotifs, setShowNotifs] = useState(false);

  const firstName = (user.fullName || 'Friend').split(' ')[0];

  const recommendations = useMemo(
    () => getRecommendationsForFocusAreas(user.focusAreas),
    [user.focusAreas]
  );

  const existingTaskTitles = useMemo(
    () => new Set(tasks.map((t) => t.title.toLowerCase())),
    [tasks]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between gap-4 relative">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F1A2E] tracking-tight">
            Hello, {firstName}! ✨
          </h1>
          <p className="text-sm sm:text-base text-[#6E687E] mt-0.5">
            You&apos;re doing great today!
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifs((prev) => !prev)}
            aria-label="Notifications"
            className="w-11 h-11 rounded-2xl bg-white border border-purple-100 shadow-xs flex items-center justify-center text-[#1F1A2E] hover:text-[#7B4CE2] hover:border-purple-200 transition-colors cursor-pointer relative"
          >
            <Bell className="w-5 h-5" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#7B4CE2] absolute top-2.5 right-2.5 ring-2 ring-white" />
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl border border-purple-100 shadow-lg p-4 z-30 space-y-2.5">
              <p className="text-xs font-bold text-[#1F1A2E] uppercase tracking-wider">
                Gentle Reminders
              </p>
              <div className="p-2.5 rounded-xl bg-[#F6F2FF] text-xs text-[#1F1A2E]">
                💧 Time for a glass of water &amp; shoulder stretch!
              </div>
              <div className="p-2.5 rounded-xl bg-[#F6F2FF] text-xs text-[#1F1A2E]">
                🔥 You&apos;re on a {user.streakDays}-day self-care streak!
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Daily Quote Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#EAE0FF] rounded-3xl border border-purple-200/70 px-6 py-5 flex items-center justify-between gap-4"
      >
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7B4CE2]">
            Daily Affirmation
          </span>
          <p className="font-script text-2xl sm:text-3xl text-[#1F1A2E] mt-1">
            “{dailyQuote}”
          </p>
        </div>
        <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-white/80 text-[#7B4CE2] items-center justify-center shrink-0">
          <Sparkles className="w-6 h-6" />
        </div>
      </motion.section>

      {/* Subtle PWA Install Card (auto-hides if installed/unsupported) */}
      <InstallPWAButton variant="card" />

      {/* Today's Vibe Card */}
      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        onClick={() => navigate('/mood')}
        className="w-full text-left bg-white rounded-3xl border border-purple-100 shadow-xs p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-purple-200 transition-all cursor-pointer"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#F6F2FF] border border-purple-100 flex items-center justify-center text-3xl shrink-0">
            {currentMood.emoji}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7B4CE2]">
              Today&apos;s Vibe
            </p>
            <h2 className="text-base sm:text-lg font-bold text-[#1F1A2E] mt-0.5">
              {currentMood.vibeText}
            </h2>
            <p className="text-xs text-[#6E687E] mt-0.5">
              Tap to update your mood check-in
            </p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-[#6E687E] shrink-0" />
      </motion.button>

      {/* Quick Actions Grid (4 Cards) */}
      <section>
        <h2 className="text-base font-bold text-[#1F1A2E] mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {QUICK_ACTIONS.map(({ title, subtitle, icon: Icon, to, iconBg }) => (
            <motion.button
              key={title}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(to)}
              className="bg-white rounded-2xl border border-purple-100 p-4 min-h-[44px] text-left shadow-xs hover:border-purple-200 transition-all cursor-pointer"
            >
              <div
                className={`w-11 h-11 rounded-2xl ${iconBg} flex items-center justify-center mb-3`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-[#1F1A2E]">{title}</p>
              <p className="text-xs text-[#6E687E] mt-0.5">{subtitle}</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Smart Hydration Tracker */}
      <HydrationCard />

      {/* Conditional Personalization: Cycle Care (Female) vs Focus/Energy Tip */}
      {user.gender === 'Female' ? (
        <CycleCareCard />
      ) : (
        <section className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-[#EAE0FF] text-[#7B4CE2] flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B4CE2]">
              Focus &amp; Energy Boost
            </p>
            <p className="text-sm font-bold text-[#1F1A2E] mt-0.5">
              Pair 25 minutes of deep focus with a 250ml water sip &amp; posture reset ⚡
            </p>
          </div>
        </section>
      )}

      {/* Your Progress Card */}
      <section className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <ProgressRing percentage={wellnessScore} />
            <div>
              <h2 className="text-lg font-bold text-[#1F1A2E]">
                Your Progress
              </h2>
              <p className="text-sm text-[#6E687E] mt-0.5">
                {completedTasksCount} of {tasks.length} daily habits completed
              </p>
              <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-[#EAE0FF] text-[#7B4CE2] text-xs font-bold">
                <Flame className="w-3.5 h-3.5" />
                <span>Self Care Streak: {user.streakDays} Days 🔥</span>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-64 pt-2 sm:pt-0">
            <p className="text-xs font-semibold text-[#6E687E] mb-1">
              Weekly Wellness Trend
            </p>
            <WellnessAreaChart data={WEEKLY_WELLNESS_TREND} />
          </div>
        </div>
      </section>

      {/* Recommended For You (Personalized by focus_areas) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#1F1A2E]">
              Recommended For You
            </h2>
            <p className="text-xs text-[#6E687E]">
              Tailored daily habits &amp; advice for your chosen goals
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/onboarding')}
            className="text-xs font-semibold text-[#7B4CE2] hover:underline cursor-pointer"
          >
            Edit goals
          </button>
        </div>

        {/* Daily Tip Card(s) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {recommendations.tips.slice(0, 2).map((tip) => (
            <div
              key={tip.focusId}
              className="bg-[#EAE0FF]/70 rounded-2xl border border-purple-200/60 p-4 flex items-start gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-white text-[#7B4CE2] flex items-center justify-center shrink-0">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7B4CE2]">
                  {tip.focusLabel} Tip
                </span>
                <p className="text-sm font-bold text-[#1F1A2E] mt-0.5">
                  {tip.title}
                </p>
                <p className="text-xs text-[#6E687E] mt-1 leading-relaxed">
                  {tip.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Recommended Daily Tasks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {recommendations.tasks.map((rec) => {
            const alreadyAdded = existingTaskTitles.has(rec.title.toLowerCase());
            return (
              <div
                key={`${rec.focusId}-${rec.title}`}
                className="bg-white rounded-2xl border border-purple-100 p-4 flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F6F2FF] text-[#7B4CE2]">
                    {rec.focusLabel}
                  </span>
                  <p className="text-sm font-bold text-[#1F1A2E] mt-1.5 truncate">
                    {rec.title}
                  </p>
                  <p className="text-xs text-[#6E687E] mt-0.5">
                    {rec.category} • {rec.timeEstimate}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={alreadyAdded}
                  onClick={() =>
                    addTask({
                      title: rec.title,
                      category: rec.category,
                      timeEstimate: rec.timeEstimate,
                    })
                  }
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    alreadyAdded
                      ? 'bg-[#EAE0FF] text-[#7B4CE2] cursor-default'
                      : 'bg-[#7B4CE2] hover:bg-[#6535CC] text-white'
                  }`}
                >
                  {alreadyAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to My Tasks</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
