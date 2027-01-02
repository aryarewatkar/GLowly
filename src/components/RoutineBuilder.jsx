import React, { useState } from 'react';
import {
  Bell,
  BellOff,
  Check,
  Volume2,
  VolumeX,
  Plus,
  Trash2,
  Music,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALARM_TONES, playAlarmChime } from '../utils/alarmSound';

export default function RoutineBuilder() {
  const {
    user,
    routineItems,
    isMuted,
    setIsMuted,
    addRoutineItem,
    toggleRoutineAlarm,
    toggleRoutineDone,
    updateRoutineTime,
    deleteRoutineItem,
    updateWellnessSettings,
    requestNotificationPermission,
  } = useApp();

  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('09:00');
  const [showSoundPanel, setShowSoundPanel] = useState(false);

  const todayIso = new Date().toISOString().slice(0, 10);
  const notifGranted =
    typeof window !== 'undefined' &&
    'Notification' in window &&
    Notification.permission === 'granted';

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addRoutineItem({ title: newTitle, timeStr: newTime, category: 'Custom' });
    setNewTitle('');
  };

  return (
    <section className="bg-white rounded-3xl border border-purple-100 shadow-xs p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#1F1A2E]">
            My Daily Routine
          </h2>
          <p className="text-xs text-[#6E687E]">
            Gentle alarms &amp; check-ins for your day
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!notifGranted && (
            <button
              type="button"
              onClick={requestNotificationPermission}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EAE0FF] hover:bg-[#7B4CE2] hover:text-white text-[#7B4CE2] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Enable Reminders</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowSoundPanel((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F2FF] hover:bg-[#EAE0FF] text-[#7B4CE2] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Music className="w-3.5 h-3.5" />
            <span>Chime Settings</span>
          </button>
        </div>
      </div>

      {/* Gen-Z Aesthetic Alarm Chime Settings */}
      {showSoundPanel && (
        <div className="rounded-2xl bg-[#F6F2FF] border border-purple-100 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#1F1A2E]">
              Select Alarm Chime
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  playAlarmChime(user.alarmTone || 'lofi_sparkle', false)
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#7B4CE2] hover:bg-[#6535CC] text-white text-xs font-semibold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Test Sound</span>
              </button>
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  isMuted
                    ? 'bg-rose-50 text-rose-600 border-rose-200'
                    : 'bg-white text-[#6E687E] border-purple-100'
                }`}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Muted</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {ALARM_TONES.map((tone) => {
              const active = (user.alarmTone || 'lofi_sparkle') === tone.id;
              return (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => {
                    updateWellnessSettings({ alarmTone: tone.id });
                    playAlarmChime(tone.id, isMuted);
                  }}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#EAE0FF] border-[#7B4CE2] text-[#7B4CE2]'
                      : 'bg-white border-purple-100 text-[#6E687E] hover:border-purple-200'
                  }`}
                >
                  {tone.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Routine List */}
      <div className="space-y-2.5">
        {routineItems.map((item) => {
          const isDone = item.doneDate === todayIso;
          return (
            <div
              key={item.id}
              className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 p-3 rounded-2xl bg-[#F6F2FF]/60 border border-purple-100"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => toggleRoutineDone(item.id)}
                  aria-label={`Mark ${item.title} done`}
                  className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    isDone
                      ? 'bg-[#7B4CE2] border-[#7B4CE2] text-white'
                      : 'border-purple-200 bg-white'
                  }`}
                >
                  {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>

                <div className="min-w-0">
                  <p
                    className={`text-sm font-semibold truncate ${
                      isDone ? 'line-through text-[#6E687E]' : 'text-[#1F1A2E]'
                    }`}
                  >
                    {item.title}
                  </p>
                  {item.intervalHours && (
                    <span className="text-[11px] font-medium text-[#7B4CE2]">
                      Every {item.intervalHours} hr
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <input
                  type="time"
                  value={item.timeStr}
                  onChange={(e) => updateRoutineTime(item.id, e.target.value)}
                  className="rounded-xl border border-purple-100 bg-white px-2.5 py-1.5 text-base sm:text-xs font-semibold text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
                />

                <button
                  type="button"
                  onClick={() => toggleRoutineAlarm(item.id)}
                  aria-label="Toggle alarm"
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                    item.alarmEnabled
                      ? 'bg-[#EAE0FF] text-[#7B4CE2] border-purple-200'
                      : 'bg-white text-[#6E687E] border-purple-100'
                  }`}
                >
                  {item.alarmEnabled ? (
                    <Bell className="w-4 h-4" />
                  ) : (
                    <BellOff className="w-4 h-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => deleteRoutineItem(item.id)}
                  aria-label="Delete routine"
                  className="p-2 rounded-xl text-[#6E687E] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Custom Routine */}
      <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add custom routine (e.g. Skincare, Gym, Study)"
          className="flex-1 rounded-2xl border border-purple-100 bg-[#F6F2FF]/50 px-4 py-2.5 text-base sm:text-sm text-[#1F1A2E] placeholder:text-[#6E687E]/70 focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
        />
        <div className="flex gap-2">
          <input
            type="time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            className="rounded-2xl border border-purple-100 bg-[#F6F2FF]/50 px-3 py-2.5 text-base sm:text-sm text-[#1F1A2E] focus:outline-none focus:ring-2 focus:ring-[#7B4CE2]"
          />
          <button
            type="submit"
            disabled={!newTitle.trim()}
            className="inline-flex items-center justify-center gap-1.5 bg-[#7B4CE2] hover:bg-[#6535CC] disabled:opacity-50 text-white text-sm font-semibold px-4 py-2.5 min-h-[44px] rounded-2xl transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </form>
    </section>
  );
}
