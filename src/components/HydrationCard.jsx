import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Plus, RotateCcw, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function HydrationCard() {
  const {
    user,
    waterConsumedMl,
    waterGoalMl,
    waterRemainingMl,
    waterLogs,
    addWater,
    undoWater,
    updateWellnessSettings,
    routineItems,
    updateRoutineInterval,
  } = useApp();

  const [showSchedule, setShowSchedule] = useState(false);

  const percentage = Math.min(
    100,
    Math.round((waterConsumedMl / Math.max(1, waterGoalMl)) * 100)
  );
  const consumedL = (waterConsumedMl / 1000).toFixed(2).replace(/\.?0+$/, '');
  const goalL = (waterGoalMl / 1000).toFixed(1);
  const remainingL = (waterRemainingMl / 1000).toFixed(2).replace(/\.?0+$/, '');

  const waterRoutine = routineItems.find((r) => r.category === 'Hydration');
  const intervalHours = waterRoutine?.intervalHours || 2;

  return (
    <section className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#EAE0FF] text-[#7B4CE2] flex items-center justify-center shrink-0">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#1F1A2E]">
              Smart Hydration
            </h2>
            <p className="text-xs sm:text-sm text-[#6E687E]">
              <span className="font-bold text-[#7B4CE2]">{consumedL}L</span> / {goalL}L
              {' — '}
              {waterRemainingMl === 0
                ? 'Daily goal reached! ✨'
                : `${remainingL}L left`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowSchedule((p) => !p)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#7B4CE2] bg-[#F6F2FF] hover:bg-[#EAE0FF] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Hours</span>
          {showSchedule ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="w-full h-3.5 rounded-full bg-[#F6F2FF] overflow-hidden border border-purple-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[#7B4CE2] to-[#A78BFA]"
          />
        </div>
        <div className="flex justify-between text-[11px] font-semibold text-[#6E687E]">
          <span>{percentage}% hydrated</span>
          <span>Every {intervalHours} hr reminder</span>
        </div>
      </div>

      {/* Quick 1-tap buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => addWater(250)}
          className="flex-1 min-w-[96px] inline-flex items-center justify-center gap-1.5 bg-[#7B4CE2] hover:bg-[#6535CC] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold py-2.5 min-h-[44px] rounded-2xl transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+250ml</span>
        </button>
        <button
          type="button"
          onClick={() => addWater(500)}
          className="flex-1 min-w-[96px] inline-flex items-center justify-center gap-1.5 bg-[#EAE0FF] hover:bg-[#7B4CE2] hover:text-white active:scale-[0.98] text-[#7B4CE2] text-xs sm:text-sm font-semibold py-2.5 min-h-[44px] rounded-2xl transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+500ml</span>
        </button>
        <button
          type="button"
          disabled={waterLogs.length === 0}
          onClick={undoWater}
          className="inline-flex items-center justify-center gap-1.5 bg-[#F6F2FF] hover:bg-[#EAE0FF] disabled:opacity-40 text-[#6E687E] hover:text-[#1F1A2E] text-xs sm:text-sm font-semibold px-4 py-2.5 min-h-[44px] rounded-2xl border border-purple-100 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Undo</span>
        </button>
      </div>

      {/* Reminder Hours & Interval */}
      {showSchedule && (
        <div className="pt-3 border-t border-purple-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#6E687E] mb-1">
              Active From
            </label>
            <input
              type="time"
              value={user.wakeTime || '08:00'}
              onChange={(e) =>
                updateWellnessSettings({ wakeTime: e.target.value })
              }
              className="w-full rounded-xl border border-purple-100 bg-[#F6F2FF]/60 px-3 py-2 text-base sm:text-xs text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#6E687E] mb-1">
              Active Until
            </label>
            <input
              type="time"
              value={user.sleepTime || '22:00'}
              onChange={(e) =>
                updateWellnessSettings({ sleepTime: e.target.value })
              }
              className="w-full rounded-xl border border-purple-100 bg-[#F6F2FF]/60 px-3 py-2 text-base sm:text-xs text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#6E687E] mb-1">
              Interval
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {[1, 2].map((hr) => (
                <button
                  key={hr}
                  type="button"
                  onClick={() =>
                    waterRoutine && updateRoutineInterval(waterRoutine.id, hr)
                  }
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    intervalHours === hr
                      ? 'bg-[#7B4CE2] text-white border-[#7B4CE2]'
                      : 'bg-[#F6F2FF] text-[#6E687E] border-purple-100'
                  }`}
                >
                  {hr} hr
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
