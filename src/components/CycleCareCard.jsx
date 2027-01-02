import React, { useMemo, useState } from 'react';
import { CalendarHeart, Sparkles, Edit3, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

function computeCycleStats(lastPeriodStart, cycleLength = 28) {
  if (!lastPeriodStart) return null;
  const start = new Date(`${lastPeriodStart}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  const normalizedDay = (((diffDays % cycleLength) + cycleLength) % cycleLength) + 1;
  const daysUntilNext = cycleLength - normalizedDay + 1;

  let phase = 'Follicular';
  let tip = 'Great time for fresh energy, gentle workouts, and planning your week ✨';

  if (normalizedDay <= 5) {
    phase = 'Period';
    tip = 'Drink warm water & take it slow today 💜';
  } else if (normalizedDay >= 13 && normalizedDay <= 16) {
    phase = 'Ovulation';
    tip = 'Peak glow & social energy — stay hydrated and celebrate small wins ✨';
  } else if (normalizedDay > 16) {
    phase = 'Luteal';
    tip = 'Prioritize cozy rest, magnesium-rich meals, and calming breathwork 🌿';
  }

  return {
    cycleDay: normalizedDay,
    phase,
    daysUntilNext,
    tip,
  };
}

export default function CycleCareCard() {
  const { user, cycleLog, saveCycleLog } = useApp();
  const [editing, setEditing] = useState(!cycleLog);
  const [startDate, setStartDate] = useState(
    cycleLog?.lastPeriodStart || new Date().toISOString().slice(0, 10)
  );
  const [cycleLength, setCycleLength] = useState(cycleLog?.cycleLength || 28);

  const stats = useMemo(
    () =>
      cycleLog
        ? computeCycleStats(cycleLog.lastPeriodStart, cycleLog.cycleLength)
        : null,
    [cycleLog]
  );

  // Only render for Female profiles
  if (user.gender !== 'Female') return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (!startDate) return;
    saveCycleLog({ lastPeriodStart: startDate, cycleLength });
    setEditing(false);
  };

  return (
    <section className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center shrink-0">
            <CalendarHeart className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#1F1A2E]">
              Cycle &amp; Period Care
            </h2>
            <p className="text-xs text-[#6E687E]">
              {stats
                ? `Day ${stats.cycleDay} • ${stats.phase} Phase`
                : 'Log your last cycle to see gentle phase insights'}
            </p>
          </div>
        </div>

        {!editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#7B4CE2] bg-[#F6F2FF] hover:bg-[#EAE0FF] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Update</span>
          </button>
        )}
      </div>

      {stats && !editing && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#F6F2FF] p-3.5 border border-purple-100">
              <p className="text-[11px] font-semibold text-[#6E687E]">
                Current Phase
              </p>
              <p className="text-base font-extrabold text-[#7B4CE2] mt-0.5">
                {stats.phase}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F6F2FF] p-3.5 border border-purple-100">
              <p className="text-[11px] font-semibold text-[#6E687E]">
                Countdown
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#1F1A2E] mt-0.5">
                Next cycle in ~{stats.daysUntilNext} days
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EAE0FF]/60 border border-purple-200/60 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#1F1A2E]">
            <Sparkles className="w-4 h-4 text-[#7B4CE2] shrink-0" />
            <span>{stats.tip}</span>
          </div>
        </div>
      )}

      {editing && (
        <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div>
            <label className="block text-[11px] font-semibold text-[#6E687E] mb-1">
              Last Period Start
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-xl border border-purple-100 bg-[#F6F2FF]/60 px-3 py-2 text-base sm:text-xs text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#6E687E] mb-1">
              Cycle Length (days)
            </label>
            <input
              type="number"
              min={18}
              max={45}
              value={cycleLength}
              onChange={(e) => setCycleLength(Number(e.target.value))}
              className="w-full rounded-xl border border-purple-100 bg-[#F6F2FF]/60 px-3 py-2 text-base sm:text-xs text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 bg-[#7B4CE2] hover:bg-[#6535CC] text-white text-xs font-semibold py-2.5 min-h-[40px] rounded-xl transition-colors cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Cycle</span>
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
