import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Dumbbell,
  Heart,
  Salad,
  Brain,
  BookOpenCheck,
  Sparkles,
  Check,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { FOCUS_AREAS } from '../data/recommendations';
import { useApp } from '../context/AppContext';

const ICONS = {
  health: Dumbbell,
  'self-care': Heart,
  diet: Salad,
  mindfulness: Brain,
  study: BookOpenCheck,
  beauty: Sparkles,
};

export default function Onboarding() {
  const { user, saveFocusAreas } = useApp();
  const navigate = useNavigate();

  const [selectedIds, setSelectedIds] = useState(
    Array.isArray(user.focusAreas) ? user.focusAreas : []
  );
  const [gender, setGender] = useState(user.gender || 'Prefer not to say');
  const [waterGoalMl, setWaterGoalMl] = useState(user.waterGoalMl || 3000);
  const [saving, setSaving] = useState(false);

  const toggleGoal = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    if (selectedIds.length === 0 || saving) return;
    setSaving(true);
    try {
      await saveFocusAreas(selectedIds, { gender, waterGoalMl });
      navigate('/', { replace: true });
    } catch {
      // Toast already handled in AppContext
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[#F6F2FF] text-[#1F1A2E] flex items-center justify-center p-4 sm:p-8 overflow-x-hidden">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl bg-white rounded-3xl border border-purple-100 shadow-sm p-6 sm:p-10 space-y-7"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE0FF] text-[#7B4CE2] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PERSONALIZE GLOWLY</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F1A2E]">
            What would you like to focus on?
          </h1>
          <p className="text-sm sm:text-base text-[#6E687E] max-w-lg mx-auto">
            Choose one or more goals so Glowly can personalize your daily plan.
          </p>
        </div>

        {/* Multi-select 6-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {FOCUS_AREAS.map((area) => {
            const Icon = ICONS[area.id] || Sparkles;
            const isSelected = selectedIds.includes(area.id);

            return (
              <motion.button
                key={area.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleGoal(area.id)}
                className={`relative text-left p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#EAE0FF] border-[#7B4CE2] shadow-xs'
                    : 'bg-[#F6F2FF]/50 border-purple-100 hover:border-purple-200 hover:bg-[#F6F2FF]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#7B4CE2] text-white'
                        : 'bg-white text-[#7B4CE2] border border-purple-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                      isSelected
                        ? 'bg-[#7B4CE2] border-[#7B4CE2] text-white'
                        : 'bg-white border-purple-200 text-transparent'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                </div>

                <h2 className="text-base font-bold text-[#1F1A2E]">
                  {area.label}
                </h2>
                <p className="text-xs text-[#6E687E] mt-1 leading-relaxed">
                  {area.subtitle}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Optional Gender & Hydration Setup */}
        <div className="rounded-2xl bg-[#F6F2FF]/80 border border-purple-100 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-bold text-[#1F1A2E] mb-2">
              Personalize Wellness (Optional)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['Female', 'Male', 'Prefer not to say'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setGender(opt)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    gender === opt
                      ? 'bg-[#7B4CE2] text-white border-[#7B4CE2]'
                      : 'bg-white text-[#6E687E] border-purple-100 hover:border-purple-200'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold text-[#1F1A2E]">
                Daily Water Goal
              </p>
              <span className="text-xs font-extrabold text-[#7B4CE2]">
                {(waterGoalMl / 1000).toFixed(1)}L
              </span>
            </div>
            <input
              type="range"
              min={1500}
              max={6000}
              step={250}
              value={waterGoalMl}
              onChange={(e) => setWaterGoalMl(Number(e.target.value))}
              className="w-full accent-[#7B4CE2] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-medium text-[#6E687E]">
              <span>1.5L</span>
              <span>3.0L</span>
              <span>6.0L</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <p className="text-xs font-semibold text-[#6E687E]">
            {selectedIds.length === 0
              ? 'Select at least 1 goal to continue'
              : `${selectedIds.length} goal${selectedIds.length > 1 ? 's' : ''} selected`}
          </p>

          <button
            type="button"
            disabled={selectedIds.length === 0 || saving}
            onClick={handleSave}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#7B4CE2] hover:bg-[#6535CC] disabled:opacity-50 active:scale-[0.98] text-white font-semibold px-7 py-3.5 rounded-2xl shadow-sm shadow-purple-200 transition-all cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving your plan...</span>
              </>
            ) : (
              <>
                <span>Save &amp; Personalize My Plan</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
