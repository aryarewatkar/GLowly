import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, GraduationCap } from 'lucide-react';
import { EXPLORE_ITEMS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const FILTER_TABS = [
  'All',
  'Health Tips',
  'Study Planner',
  'Mindfulness',
  'Beauty',
];

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const catParam = searchParams.get('cat');
  const activeTab =
    catParam && FILTER_TABS.includes(catParam) ? catParam : 'All';

  const { studyPlanner, toggleStudyItem } = useApp();

  const handleTabChange = (tab) => {
    if (tab === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ cat: tab });
    }
  };

  const filteredCards = useMemo(() => {
    if (activeTab === 'All') return EXPLORE_ITEMS;
    return EXPLORE_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const showStudyPlanner = activeTab === 'All' || activeTab === 'Study Planner';

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F1A2E]">
          Explore Wellness
        </h1>
        <p className="text-sm sm:text-base text-[#6E687E] mt-0.5">
          Curated tips, study focus tools, and gentle rituals.
        </p>
      </header>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {FILTER_TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabChange(tab)}
              className={`px-4 py-2 min-h-[44px] rounded-full text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#7B4CE2] text-white shadow-xs'
                  : 'bg-white text-[#6E687E] border border-purple-100 hover:border-purple-200 hover:text-[#1F1A2E]'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Study Planner Mini-Checklist */}
      {showStudyPlanner && (
        <section className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-[#EAE0FF] text-[#7B4CE2] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#1F1A2E]">
                  Study Planner Mini-Checklist
                </h2>
                <p className="text-xs text-[#6E687E]">
                  Stay calm &amp; focused with small sprints
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {studyPlanner.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleStudyItem(item.id)}
                className="w-full flex items-center gap-3 p-3 rounded-2xl bg-[#F6F2FF]/70 hover:bg-[#EAE0FF]/50 border border-purple-100 text-left transition-colors cursor-pointer"
              >
                <span
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
                    item.done
                      ? 'bg-[#7B4CE2] border-[#7B4CE2] text-white'
                      : 'border-purple-200 bg-white'
                  }`}
                >
                  {item.done && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span
                  className={`text-sm font-medium ${
                    item.done ? 'line-through text-[#6E687E]' : 'text-[#1F1A2E]'
                  }`}
                >
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Curated Wellness Cards Grid */}
      {filteredCards.length > 0 && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${card.accent}`}
                  >
                    {card.category}
                  </span>
                  <span className="text-[11px] font-semibold text-[#6E687E]">
                    {card.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1F1A2E]">
                  {card.title}
                </h3>
                <p className="text-sm text-[#6E687E] leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="pt-2 border-t border-purple-50 flex items-center gap-1.5 text-xs font-semibold text-[#7B4CE2]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Curated for your Glowly routine</span>
              </div>
            </motion.div>
          ))}
        </section>
      )}
    </div>
  );
}
