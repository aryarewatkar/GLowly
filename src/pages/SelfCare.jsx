import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trash2, Sparkles, Plus, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import HydrationCard from '../components/HydrationCard';
import RoutineBuilder from '../components/RoutineBuilder';

const CATEGORIES = ['For You', 'Health', 'Mind', 'Beauty'];

export default function SelfCare() {
  const { tasks, toggleTask, deleteTask, setIsQuickAddOpen, wellnessScore } =
    useApp();
  const [activeCategory, setActiveCategory] = useState('For You');

  const filteredTasks = useMemo(() => {
    if (activeCategory === 'For You') return tasks;
    return tasks.filter((t) => t.category === activeCategory);
  }, [tasks, activeCategory]);

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F1A2E]">
            Self Care &amp; Tasks
          </h1>
          <p className="text-sm sm:text-base text-[#6E687E] mt-0.5">
            {wellnessScore}% of today&apos;s routine complete
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsQuickAddOpen(true)}
          className="inline-flex items-center gap-1.5 bg-[#7B4CE2] hover:bg-[#6535CC] text-white text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-xs transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </header>

      {/* Soft Aesthetic Banner */}
      <div className="bg-[#EAE0FF] rounded-3xl border border-purple-200/70 px-6 py-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#7B4CE2]">
            Gentle Reminder
          </p>
          <p className="font-script text-2xl sm:text-3xl text-[#1F1A2E] mt-0.5">
            You deserve a happy you
          </p>
        </div>
        <div className="w-11 h-11 rounded-2xl bg-white text-[#7B4CE2] flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 min-h-[44px] rounded-full text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#7B4CE2] text-white shadow-xs'
                  : 'bg-white text-[#6E687E] border border-purple-100 hover:border-purple-200 hover:text-[#1F1A2E]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Interactive Checklist */}
      <section className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-3xl border border-purple-100 p-8 text-center text-[#6E687E] text-sm"
            >
              No tasks in this category yet. Tap &ldquo;Add Task&rdquo; to
              create one!
            </motion.div>
          ) : (
            filteredTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="bg-white rounded-2xl border border-purple-100 px-4 py-3.5 flex items-center justify-between gap-3 shadow-xs hover:border-purple-200 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  className="flex items-center gap-3.5 flex-1 text-left cursor-pointer"
                >
                  <motion.span
                    animate={{
                      scale: task.completed ? [1, 1.15, 1] : 1,
                    }}
                    transition={{ duration: 0.25 }}
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                      task.completed
                        ? 'bg-[#7B4CE2] border-[#7B4CE2] text-white'
                        : 'border-purple-200 bg-[#F6F2FF]'
                    }`}
                  >
                    {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </motion.span>

                  <div className="min-w-0">
                    <p
                      className={`text-sm sm:text-base font-semibold transition-all ${
                        task.completed
                          ? 'line-through text-[#6E687E]'
                          : 'text-[#1F1A2E]'
                      }`}
                    >
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EAE0FF] text-[#7B4CE2]">
                        {task.category}
                      </span>
                      {task.timeEstimate && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#6E687E]">
                          <Clock className="w-3 h-3" />
                          {task.timeEstimate}
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label="Delete task"
                  className="p-2 rounded-xl text-[#6E687E] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </section>

      {/* Smart Hydration & Custom Daily Routine */}
      <HydrationCard />
      <RoutineBuilder />
    </div>
  );
}
