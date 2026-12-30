import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Smile, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-dvh bg-[#F6F2FF] text-[#1F1A2E] flex items-center justify-center p-5 sm:p-8 overflow-x-hidden">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center lg:text-left space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAE0FF] text-[#7B4CE2] text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>YOUR DAILY WELLNESS COMPANION</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-script text-6xl sm:text-7xl font-bold text-[#7B4CE2] leading-tight">
              Glowly
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-[#1F1A2E]">
              Plan • Care • Be Happy
            </p>
          </div>

          <p className="text-[#6E687E] text-base sm:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed">
            A calm, joyful space to track your daily mood, build gentle self-care
            routines, and reflect on what makes you feel your best.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/auth')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#7B4CE2] hover:bg-[#6535CC] active:scale-[0.98] text-white font-semibold px-8 py-3.5 rounded-2xl shadow-md shadow-purple-200 transition-all cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/auth?mode=login')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EAE0FF]/60 text-[#7B4CE2] border border-purple-100 font-semibold px-6 py-3.5 rounded-2xl transition-all cursor-pointer"
            >
              <span>I already have an account</span>
            </button>
          </div>
        </motion.div>

        {/* Right Aesthetic Preview Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative"
        >
          <div className="bg-white rounded-3xl border border-purple-100 shadow-sm p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#6E687E]">
                  Today’s Vibe
                </p>
                <p className="text-lg font-bold text-[#1F1A2E] mt-0.5">
                  Calm &amp; Focused 😌
                </p>
              </div>
              <span className="w-11 h-11 rounded-2xl bg-[#EAE0FF] text-[#7B4CE2] flex items-center justify-center">
                <Smile className="w-6 h-6" />
              </span>
            </div>

            <div className="bg-[#F6F2FF] rounded-2xl p-4 border border-purple-100">
              <p className="font-script text-2xl text-[#7B4CE2] text-center">
                “Take care of yourself, you deserve it”
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                '10-minute morning breathwork',
                'Drink 2L of water with lemon',
                'Evening lavender skincare',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#F6F2FF]/60 border border-purple-100/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#7B4CE2] shrink-0" />
                  <span className="text-sm font-medium text-[#1F1A2E]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 text-xs font-semibold text-[#6E687E]">
              <span className="inline-flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-[#7B4CE2]" />
                Self-Care Streak: 5 Days
              </span>
              <span className="text-[#7B4CE2]">75% Wellness</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
