import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home,
  Smile,
  HeartHandshake,
  BookOpen,
  Compass,
  User,
  Plus,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import InstallPWAButton from './InstallPWAButton';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/mood', label: 'Mood Tracker', icon: Smile },
  { to: '/self-care', label: 'Self Care', icon: HeartHandshake },
  { to: '/journal', label: 'Journal', icon: BookOpen },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar() {
  const { user, setIsQuickAddOpen } = useApp();
  const navigate = useNavigate();

  const initials = (user.fullName || 'G')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 md:left-0 bg-white border-r border-purple-100 px-5 py-6 z-30">
      {/* Brand */}
      <button
        type="button"
        onClick={() => navigate('/')}
        className="flex items-center gap-2.5 text-left mb-7 group cursor-pointer"
      >
        <div className="w-10 h-10 rounded-2xl bg-[#EAE0FF] flex items-center justify-center text-[#7B4CE2] shadow-xs group-hover:scale-105 transition-transform">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <span className="font-script text-3xl font-bold text-[#7B4CE2] leading-none block">
            Glowly
          </span>
          <span className="text-[11px] font-medium text-[#6E687E] tracking-wide">
            Plan • Care • Be Happy
          </span>
        </div>
      </button>

      {/* Primary Quick-Add CTA */}
      <button
        type="button"
        onClick={() => setIsQuickAddOpen(true)}
        className="w-full mb-6 flex items-center justify-center gap-2 bg-[#7B4CE2] hover:bg-[#6535CC] active:scale-[0.98] text-white font-semibold py-3 px-4 rounded-2xl shadow-sm shadow-purple-200 transition-all cursor-pointer"
      >
        <Plus className="w-5 h-5" />
        <span>Add Task / Mood</span>
      </button>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-[#EAE0FF] text-[#7B4CE2]'
                  : 'text-[#6E687E] hover:bg-[#F6F2FF] hover:text-[#1F1A2E]'
              }`
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Compact Install App Pill */}
      <div className="mt-4 flex justify-center">
        <InstallPWAButton variant="pill" />
      </div>

      {/* User Profile Preview */}
      <button
        type="button"
        onClick={() => navigate('/profile')}
        className="mt-3 flex items-center gap-3 p-3 rounded-2xl bg-[#F6F2FF] hover:bg-[#EAE0FF]/70 border border-purple-100 transition-colors text-left cursor-pointer"
      >
        <div className="w-10 h-10 rounded-full bg-[#7B4CE2] text-white font-bold text-sm flex items-center justify-center shrink-0">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            initials
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#1F1A2E] truncate">
            {user.fullName}
          </p>
          <p className="text-xs text-[#6E687E] truncate">
            {user.streakDays} day streak 🔥
          </p>
        </div>
      </button>
    </aside>
  );
}
