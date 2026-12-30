import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOOD_OPTIONS } from '../data/mockData';
import MoodChart from '../components/MoodChart';

export default function MoodTracker() {
  const { currentMoodKey, moodHistory, logMood } = useApp();
  const [selectedMood, setSelectedMood] = useState(currentMoodKey);
  const [note, setNote] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    logMood({ moodKey: selectedMood, note });
    setNote('');
  };

  const weeklySummary = useMemo(() => {
    const happyDays = moodHistory.filter(
      (m) => m.moodKey === 'Happy' || m.moodKey === 'Calm'
    ).length;
    if (happyDays >= 4) {
      return `You've been happy or calm for ${happyDays} days this week!`;
    }
    return `You logged ${moodHistory.length} mood check-ins this week — keep showing up for yourself!`;
  }, [moodHistory]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F1A2E]">
          Mood Tracker
        </h1>
        <p className="text-sm sm:text-base text-[#6E687E] mt-0.5">
          Check in with how you&apos;re feeling right now.
        </p>
      </header>

      {/* Emoji Selector & Note Form */}
      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSave}
        className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 sm:p-6 space-y-5"
      >
        <div>
          <p className="text-sm font-bold text-[#1F1A2E] mb-3">
            How are you feeling today?
          </p>
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {MOOD_OPTIONS.map((mood) => {
              const active = selectedMood === mood.key;
              return (
                <button
                  key={mood.key}
                  type="button"
                  onClick={() => setSelectedMood(mood.key)}
                  className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#EAE0FF]/70 border-[#7B4CE2] ring-2 ring-[#7B4CE2] scale-[1.03]'
                      : 'bg-[#F6F2FF]/60 border-purple-100 hover:border-purple-200'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl">{mood.emoji}</span>
                  <span
                    className={`text-xs font-semibold ${
                      active ? 'text-[#7B4CE2]' : 'text-[#6E687E]'
                    }`}
                  >
                    {mood.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
            Reflection Note
          </label>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a little note... e.g. Productive day!"
            className="w-full rounded-2xl border border-purple-100 bg-[#F6F2FF]/50 px-4 py-3 text-base sm:text-sm text-[#1F1A2E] placeholder:text-[#6E687E]/70 focus:outline-none focus:ring-2 focus:ring-[#7B4CE2] resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#7B4CE2] hover:bg-[#6535CC] active:scale-[0.98] text-white font-semibold px-7 py-3 rounded-2xl shadow-sm shadow-purple-200 transition-all cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>Save Mood</span>
        </button>
      </motion.form>

      {/* Insight Banner */}
      <div className="bg-[#EAE0FF] rounded-3xl border border-purple-200/70 p-5 flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-white text-[#7B4CE2] flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#7B4CE2]">
            Weekly Insight
          </p>
          <p className="text-sm sm:text-base font-bold text-[#1F1A2E]">
            {weeklySummary}
          </p>
        </div>
      </div>

      {/* Mood Trends BarChart */}
      <section className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#1F1A2E]">Mood Trends</h2>
            <p className="text-xs text-[#6E687E]">
              Your 7-day emotional rhythm (Mon – Sun)
            </p>
          </div>
        </div>
        <MoodChart data={moodHistory} />
      </section>
    </div>
  );
}
