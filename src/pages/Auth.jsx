import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Mail, Lock, User, Loader2, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import InstallPWAButton from '../components/InstallPWAButton';

export default function Auth() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'login' ? 'login' : 'signup';

  const [mode, setMode] = useState(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [confirmationMsg, setConfirmationMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, signup, isSupabaseConfigured } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setConfirmationMsg('');

    if (mode === 'signup' && fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signup') {
        const res = await signup({ fullName, email, password });
        if (res?.requiresEmailConfirmation) {
          setConfirmationMsg(
            `We sent a confirmation link to ${email}. Please verify your email, then log in!`
          );
          setMode('login');
          return;
        }
      } else {
        await login({
          email,
          password,
          fullName: email.split('@')[0],
        });
      }
      navigate('/');
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[#F6F2FF] flex flex-col items-center justify-center p-5 overflow-x-hidden">
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-purple-100 shadow-sm p-6 sm:p-8"
        >
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#EAE0FF] text-[#7B4CE2] mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h1 className="font-script text-4xl font-bold text-[#7B4CE2]">
              Glowly
            </h1>
            <p className="text-sm text-[#6E687E] mt-1">
              {mode === 'signup'
                ? 'Create your calm daily space'
                : 'Welcome back, lovely soul'}
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mb-4 rounded-2xl bg-[#F6F2FF] border border-purple-100 px-3.5 py-2.5 text-xs text-[#6E687E]">
              Running in local demo mode. Add <code className="font-semibold text-[#7B4CE2]">VITE_SUPABASE_URL</code> &amp; <code className="font-semibold text-[#7B4CE2]">VITE_SUPABASE_ANON_KEY</code> to <code className="font-semibold text-[#7B4CE2]">.env</code> for live multi-user sync.
            </div>
          )}

          {/* Toggle */}
          <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-[#F6F2FF] rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
                setConfirmationMsg('');
              }}
              className={`py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-white text-[#7B4CE2] shadow-xs'
                  : 'text-[#6E687E] hover:text-[#1F1A2E]'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-[#7B4CE2] shadow-xs'
                  : 'text-[#6E687E] hover:text-[#1F1A2E]'
              }`}
            >
              Log In
            </button>
          </div>

          {confirmationMsg && (
            <div className="mb-4 flex items-start gap-2.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-2xl px-3.5 py-3">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{confirmationMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#6E687E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aria Vance"
                    className="w-full rounded-2xl border border-purple-100 bg-[#F6F2FF]/50 pl-10 pr-4 py-3 text-base sm:text-sm text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#6E687E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aria@glowly.app"
                  className="w-full rounded-2xl border border-purple-100 bg-[#F6F2FF]/50 pl-10 pr-4 py-3 text-base sm:text-sm text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6E687E] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#6E687E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  placeholder={mode === 'signup' ? 'Min. 6 characters' : '••••••••'}
                  className="w-full rounded-2xl border border-purple-100 bg-[#F6F2FF]/50 pl-10 pr-4 py-3 text-base sm:text-sm text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                />
              </div>
              {mode === 'signup' && (
                <p className="text-xs text-[#6E687E] mt-1">
                  Must be at least 6 characters
                </p>
              )}
            </div>

            {error && (
              <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-100 rounded-xl px-3.5 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-[#7B4CE2] hover:bg-[#6535CC] disabled:opacity-60 active:scale-[0.98] text-white font-semibold py-3.5 rounded-2xl shadow-sm shadow-purple-200 transition-all cursor-pointer mt-2"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {mode === 'signup' ? 'Create Glowly Account' : 'Sign In'}
              </span>
            </button>
          </form>

          <div className="mt-4 pt-3 border-t border-purple-50 flex justify-center">
            <InstallPWAButton variant="pill" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
