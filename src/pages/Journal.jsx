import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Plus, Trash2, X, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOOD_OPTIONS } from '../data/mockData';

export default function Journal() {
  const { journals, addJournal, deleteJournal, currentMoodKey } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [moodTag, setMoodTag] = useState(currentMoodKey);

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    addJournal({ title, body, moodTag });
    setTitle('');
    setBody('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F1A2E]">
            My Journal
          </h1>
          <p className="text-sm sm:text-base text-[#6E687E] mt-0.5">
            A safe corner for your thoughts &amp; gratitude.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 bg-[#7B4CE2] hover:bg-[#6535CC] text-white text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-xs transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Entry</span>
        </button>
      </header>

      {/* Journal Entries List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {journals.length === 0 ? (
            <div className="bg-white rounded-3xl border border-purple-100 p-10 text-center">
              <BookOpen className="w-8 h-8 text-[#7B4CE2] mx-auto mb-2" />
              <p className="text-sm font-semibold text-[#1F1A2E]">
                No journal entries yet
              </p>
              <p className="text-xs text-[#6E687E] mt-1">
                Start writing your first reflection today.
              </p>
            </div>
          ) : (
            journals.map((entry) => (
              <motion.article
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="bg-white rounded-3xl border border-purple-100 p-5 sm:p-6 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F6F2FF] text-[#6E687E] border border-purple-100">
                        <Calendar className="w-3 h-3 text-[#7B4CE2]" />
                        {entry.date}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EAE0FF] text-[#7B4CE2]">
                        {entry.moodTag}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#1F1A2E]">
                      {entry.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteJournal(entry.id)}
                    aria-label="Delete entry"
                    className="p-2 rounded-xl text-[#6E687E] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[#6E687E] leading-relaxed whitespace-pre-line">
                  {entry.body}
                </p>
              </motion.article>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Write Journal Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-[#1F1A2E]/25 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              className="relative w-[92vw] sm:w-full sm:max-w-lg max-h-[90dvh] overflow-y-auto bg-white rounded-3xl border border-purple-100 shadow-xl p-6 z-10"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-[#1F1A2E]">
                  Write a Journal Entry
                </h2>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#F6F2FF] text-[#6E687E] hover:text-[#1F1A2E] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Peaceful Evening Thoughts"
                    autoFocus
                    className="w-full rounded-2xl border border-purple-100 bg-[#F6F2FF]/50 px-4 py-3 text-base sm:text-sm text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                    Mood Tag
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {MOOD_OPTIONS.map((m) => (
                      <button
                        key={m.key}
                        type="button"
                        onClick={() => setMoodTag(m.key)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          moodTag === m.key
                            ? 'bg-[#7B4CE2] text-white border-[#7B4CE2]'
                            : 'bg-[#F6F2FF] text-[#6E687E] border-purple-100'
                        }`}
                      >
                        {m.emoji} {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                    Your Reflection
                  </label>
                  <textarea
                    rows={5}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="How did today feel? What are you grateful for?"
                    className="w-full rounded-2xl border border-purple-100 bg-[#F6F2FF]/50 px-4 py-3 text-base sm:text-sm text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!title.trim() || !body.trim()}
                  className="w-full bg-[#7B4CE2] hover:bg-[#6535CC] disabled:opacity-50 text-white font-semibold py-3 rounded-2xl transition-all cursor-pointer"
                >
                  Save Entry
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
