import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Plus, BookOpen, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function BottomNav() {
  const { setIsQuickAddOpen } = useApp();

  const linkClass = ({ isActive }) =>
    `flex flex-col items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-semibold transition-colors ${
      isActive ? 'text-[#7B4CE2]' : 'text-[#6E687E] hover:text-[#1F1A2E]'
    }`;

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-purple-100 px-3 pt-1.5 pb-safe z-40">
      <div className="max-w-md mx-auto grid grid-cols-5 items-center">
        <NavLink to="/" end className={linkClass}>
          <Home className="w-5 h-5" />
          <span>Home</span>
        </NavLink>

        <NavLink to="/explore" className={linkClass}>
          <Compass className="w-5 h-5" />
          <span>Explore</span>
        </NavLink>

        {/* Center raised circular + button */}
        <div className="flex justify-center -mt-6">
          <button
            type="button"
            onClick={() => setIsQuickAddOpen(true)}
            aria-label="Quick Add"
            className="w-14 h-14 rounded-full bg-[#7B4CE2] hover:bg-[#6535CC] active:scale-95 text-white shadow-lg shadow-purple-300 flex items-center justify-center border-4 border-[#F6F2FF] transition-all cursor-pointer"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>

        <NavLink to="/journal" className={linkClass}>
          <BookOpen className="w-5 h-5" />
          <span>Journal</span>
        </NavLink>

        <NavLink to="/profile" className={linkClass}>
          <User className="w-5 h-5" />
          <span>Profile</span>
        </NavLink>
      </div>
    </nav>
  );
}
