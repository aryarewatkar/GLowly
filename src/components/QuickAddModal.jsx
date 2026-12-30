import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckSquare, Smile, BookOpen, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['Health', 'Mind', 'Beauty'];

export default function QuickAddModal() {
  const { isQuickAddOpen, setIsQuickAddOpen, addTask } = useApp();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Mind');
  const [timeEstimate, setTimeEstimate] = useState('15 min');

  const handleClose = () => {
    setIsQuickAddOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title, category, timeEstimate });
    setTitle('');
    setCategory('Mind');
    setTimeEstimate('15 min');
    handleClose();
  };

  const handleJump = (path) => {
    handleClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isQuickAddOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#1F1A2E]/25 backdrop-blur-[2px]"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative w-[92vw] sm:w-full sm:max-w-md max-h-[90dvh] overflow-y-auto bg-white rounded-3xl border border-purple-100 shadow-xl p-6 z-10"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-[#EAE0FF] text-[#7B4CE2] flex items-center justify-center">
                  <CheckSquare className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-bold text-[#1F1A2E]">
                  Quick Add
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-[#F6F2FF] text-[#6E687E] hover:text-[#1F1A2E] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Task Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                  New Self-Care Task
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Drink chamomile tea & stretch"
                  autoFocus
                  className="w-full rounded-2xl border border-purple-100 bg-[#F6F2FF]/60 px-4 py-3 text-base sm:text-sm text-[#1F1A2E] placeholder:text-[#6E687E]/70 focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                    Category
                  </label>
                  <div className="flex gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          category === cat
                            ? 'bg-[#7B4CE2] text-white border-[#7B4CE2]'
                            : 'bg-[#F6F2FF] text-[#6E687E] border-purple-100 hover:border-purple-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={timeEstimate}
                    onChange={(e) => setTimeEstimate(e.target.value)}
                    placeholder="15 min"
                    className="w-full rounded-xl border border-purple-100 bg-[#F6F2FF]/60 px-3 py-2 text-base sm:text-xs text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!title.trim()}
                className="w-full flex items-center justify-center gap-2 bg-[#7B4CE2] hover:bg-[#6535CC] disabled:opacity-50 text-white font-semibold py-3 rounded-2xl transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Daily Task</span>
              </button>
            </form>

            {/* Quick Jump Shortcuts */}
            <div className="mt-5 pt-4 border-t border-purple-100">
              <p className="text-xs font-semibold text-[#6E687E] mb-2.5">
                Or jump straight to
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleJump('/mood')}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-[#F6F2FF] hover:bg-[#EAE0FF] text-[#7B4CE2] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Smile className="w-4 h-4" />
                  <span>Log Mood</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleJump('/journal')}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-[#F6F2FF] hover:bg-[#EAE0FF] text-[#7B4CE2] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Write Journal</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
