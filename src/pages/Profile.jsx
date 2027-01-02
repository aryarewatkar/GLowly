import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Target,
  HeartPulse,
  Settings,
  Info,
  LogOut,
  ChevronRight,
  Edit3,
  Check,
  Flame,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOCUS_AREAS } from '../data/recommendations';
import InstallPWAButton from '../components/InstallPWAButton';

export default function Profile() {
  const {
    user,
    updateProfile,
    updateWellnessSettings,
    wellnessScore,
    completedTasksCount,
    logout,
    showToast,
  } = useApp();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user.fullName);
  const [bioInput, setBioInput] = useState(user.bio);

  const initials = (user.fullName || 'G')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    updateProfile({
      fullName: nameInput.trim(),
      bio: bioInput.trim() || 'Dream Big • Study Hard • Stay Happy',
    });
    setIsEditing(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/auth');
  };

  const MENU_ITEMS = [
    {
      label: 'My Journal',
      icon: BookOpen,
      onClick: () => navigate('/journal'),
    },
    {
      label: 'My Goals',
      icon: Target,
      onClick: () => navigate('/self-care'),
    },
    {
      label: 'Health Tips',
      icon: HeartPulse,
      onClick: () => navigate('/explore?cat=Health%20Tips'),
    },
    {
      label: 'App Settings',
      icon: Settings,
      onClick: () => showToast('Soft Lavender theme is active 💜'),
    },
    {
      label: 'About Glowly',
      icon: Info,
      onClick: () => showToast('Glowly v1.0 — Plan • Care • Be Happy ✨'),
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F1A2E]">
          Profile
        </h1>
        <p className="text-sm sm:text-base text-[#6E687E] mt-0.5">
          Your personal space &amp; wellness milestones.
        </p>
      </header>

      {/* Profile Header Card */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border border-purple-100 shadow-xs p-6"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-20 h-20 rounded-full bg-[#EAE0FF] text-[#7B4CE2] font-extrabold text-2xl flex items-center justify-center border-4 border-[#F6F2FF] shrink-0">
              {initials}
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="space-y-2.5 w-full sm:w-72">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full rounded-xl border border-purple-200 bg-[#F6F2FF]/60 px-3 py-2 text-base sm:text-sm font-bold text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                />
                <input
                  type="text"
                  value={bioInput}
                  onChange={(e) => setBioInput(e.target.value)}
                  className="w-full rounded-xl border border-purple-200 bg-[#F6F2FF]/60 px-3 py-2 text-base sm:text-xs text-[#6E687E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#7B4CE2] text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </form>
            ) : (
              <div>
                <h2 className="text-xl font-extrabold text-[#1F1A2E]">
                  {user.fullName}
                </h2>
                <p className="text-sm text-[#6E687E] mt-0.5">{user.bio}</p>
                <p className="text-xs text-[#7B4CE2] font-medium mt-1">
                  {user.email}
                </p>
                {Array.isArray(user.focusAreas) && user.focusAreas.length > 0 && (
                  <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-2.5">
                    {user.focusAreas.map((areaId) => {
                      const area = FOCUS_AREAS.find((a) => a.id === areaId);
                      if (!area) return null;
                      return (
                        <span
                          key={areaId}
                          className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EAE0FF] text-[#7B4CE2]"
                        >
                          {area.label}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {!isEditing && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => navigate('/onboarding')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-2xl bg-[#EAE0FF] hover:bg-[#7B4CE2] hover:text-white text-[#7B4CE2] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Target className="w-3.5 h-3.5" />
                <span>Edit My Goals</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-2xl bg-[#F6F2FF] hover:bg-[#EAE0FF] text-[#7B4CE2] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            </div>
          )}
        </div>
      </motion.section>

      {/* 3 Stat Cards */}
      <section className="grid grid-cols-3 gap-2.5 sm:gap-4">
        <div className="bg-white rounded-2xl border border-purple-100 p-3 sm:p-4 text-center shadow-xs">
          <Flame className="w-5 h-5 text-[#7B4CE2] mx-auto mb-1.5" />
          <p className="text-xl sm:text-2xl font-extrabold text-[#1F1A2E]">
            {user.streakDays}
          </p>
          <p className="text-[11px] sm:text-xs font-semibold text-[#6E687E]">Day Streak</p>
        </div>

        <div className="bg-white rounded-2xl border border-purple-100 p-3 sm:p-4 text-center shadow-xs">
          <Sparkles className="w-5 h-5 text-[#7B4CE2] mx-auto mb-1.5" />
          <p className="text-xl sm:text-2xl font-extrabold text-[#1F1A2E]">
            {wellnessScore}%
          </p>
          <p className="text-[11px] sm:text-xs font-semibold text-[#6E687E]">Wellness Score</p>
        </div>

        <div className="bg-white rounded-2xl border border-purple-100 p-3 sm:p-4 text-center shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-[#7B4CE2] mx-auto mb-1.5" />
          <p className="text-xl sm:text-2xl font-extrabold text-[#1F1A2E]">
            {completedTasksCount}
          </p>
          <p className="text-[11px] sm:text-xs font-semibold text-[#6E687E]">Goals Done</p>
        </div>
      </section>

      {/* Wellness Preferences (Gender & Hydration Goal) */}
      <section className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#1F1A2E]">
            Wellness &amp; Hydration Settings
          </h2>
          <span className="text-xs font-bold text-[#7B4CE2]">
            Goal: {((user.waterGoalMl || 3000) / 1000).toFixed(1)}L / day
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-[#6E687E] mb-2">
              Personalization Profile
            </p>
            <div className="flex flex-wrap gap-1.5">
              {['Female', 'Male', 'Prefer not to say'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => updateWellnessSettings({ gender: opt })}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    (user.gender || 'Prefer not to say') === opt
                      ? 'bg-[#7B4CE2] text-white border-[#7B4CE2]'
                      : 'bg-[#F6F2FF] text-[#6E687E] border-purple-100 hover:border-purple-200'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#6E687E] mb-2">
              Daily Water Target (1.5L – 6.0L)
            </p>
            <input
              type="range"
              min={1500}
              max={6000}
              step={250}
              value={user.waterGoalMl || 3000}
              onChange={(e) =>
                updateWellnessSettings({ waterGoalMl: Number(e.target.value) })
              }
              className="w-full accent-[#7B4CE2] cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* Menu List */}
      <section className="bg-white rounded-3xl border border-purple-100 shadow-xs divide-y divide-purple-50 overflow-hidden">
        {MENU_ITEMS.map(({ label, icon: Icon, onClick }) => (
          <button
            key={label}
            type="button"
            onClick={onClick}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#F6F2FF]/60 transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-[#EAE0FF]/70 text-[#7B4CE2] flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-sm font-semibold text-[#1F1A2E]">
                {label}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#6E687E]" />
          </button>
        ))}
      </section>

      {/* Install App (PWA) */}
      <InstallPWAButton variant="button" />

      {/* Log Out */}
      <button
        type="button"
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 bg-white hover:bg-rose-50 text-rose-600 border border-rose-100 font-semibold py-3.5 rounded-2xl transition-colors cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span>Log Out</span>
      </button>
    </div>
  );
}
