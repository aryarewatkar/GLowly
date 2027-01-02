import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  DAILY_QUOTES,
  DEFAULT_ROUTINE_ITEMS,
  INITIAL_JOURNALS,
  INITIAL_STUDY_PLANNER,
  INITIAL_TASKS,
  INITIAL_WEEKLY_MOODS,
  MOCK_USER,
  MOOD_OPTIONS,
} from '../data/mockData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  createJournalRecord,
  createRoutineItemRecord,
  createTaskRecord,
  createWaterLogRecord,
  deleteJournalRecord,
  deleteRoutineItemRecord,
  deleteTaskRecord,
  deleteWaterLogRecord,
  fetchUserWorkspace,
  seedDefaultRoutineRecords,
  updateRoutineItemRecord,
  updateStudyPlannerItem,
  updateTaskCompleted,
  updateUserFocusAreas,
  updateUserProfile,
  updateUserWellnessSettings,
  upsertCycleLogRecord,
  upsertMoodLog,
} from '../services/glowlyApi';
import { playAlarmChime } from '../utils/alarmSound';

const STORAGE_KEY = 'glowly_app_state_v2';

const AppContext = createContext(null);

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AppProvider({ children }) {
  const saved = useMemo(
    () => (isSupabaseConfigured ? null : loadSavedState()),
    []
  );

  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [isAuthenticated, setIsAuthenticated] = useState(
    isSupabaseConfigured ? false : (saved?.isAuthenticated ?? true)
  );
  const [user, setUser] = useState(
    isSupabaseConfigured
      ? {
          id: '',
          fullName: '',
          email: '',
          bio: 'Dream Big • Study Hard • Stay Happy',
          avatarUrl: '',
          streakDays: 1,
          focusAreas: [],
          gender: 'Prefer not to say',
          waterGoalMl: 3000,
          wakeTime: '08:00',
          sleepTime: '22:30',
          alarmTone: 'lofi_sparkle',
        }
      : (saved?.user ?? { ...MOCK_USER, focusAreas: [] })
  );
  const [tasks, setTasks] = useState(
    isSupabaseConfigured ? [] : (saved?.tasks ?? INITIAL_TASKS)
  );
  const [moodHistory, setMoodHistory] = useState(
    isSupabaseConfigured ? [] : (saved?.moodHistory ?? INITIAL_WEEKLY_MOODS)
  );
  const [currentMoodKey, setCurrentMoodKey] = useState(
    isSupabaseConfigured ? 'Calm' : (saved?.currentMoodKey ?? 'Calm')
  );
  const [journals, setJournals] = useState(
    isSupabaseConfigured ? [] : (saved?.journals ?? INITIAL_JOURNALS)
  );
  const [studyPlanner, setStudyPlanner] = useState(
    isSupabaseConfigured ? [] : (saved?.studyPlanner ?? INITIAL_STUDY_PLANNER)
  );
  const [waterLogs, setWaterLogs] = useState(
    isSupabaseConfigured ? [] : (saved?.waterLogs ?? [{ id: 'w1', amountMl: 500 }, { id: 'w2', amountMl: 500 }])
  );
  const [routineItems, setRoutineItems] = useState(
    isSupabaseConfigured ? [] : (saved?.routineItems ?? DEFAULT_ROUTINE_ITEMS)
  );
  const [cycleLog, setCycleLog] = useState(
    isSupabaseConfigured ? null : (saved?.cycleLog ?? null)
  );

  const [isMuted, setIsMuted] = useState(false);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const lastTriggeredRef = useRef({});

  const showToast = useCallback((message) => {
    const id = Date.now();
    setToast({ id, message });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3400);
  }, []);

  const hydrateFromSupabase = useCallback(
    async (authUser) => {
      if (!authUser) {
        setIsAuthenticated(false);
        setTasks([]);
        setMoodHistory([]);
        setJournals([]);
        setStudyPlanner([]);
        setWaterLogs([]);
        setRoutineItems([]);
        setCycleLog(null);
        setAuthLoading(false);
        return;
      }

      try {
        const workspace = await fetchUserWorkspace(authUser.id);
        setUser(
          workspace?.profile || {
            id: authUser.id,
            fullName:
              authUser.user_metadata?.full_name ||
              authUser.email?.split('@')[0] ||
              'Glowly Friend',
            email: authUser.email || '',
            bio: 'Dream Big • Study Hard • Stay Happy',
            avatarUrl: '',
            streakDays: 1,
            focusAreas: [],
            gender: 'Prefer not to say',
            waterGoalMl: 3000,
            wakeTime: '08:00',
            sleepTime: '22:30',
            alarmTone: 'lofi_sparkle',
          }
        );
        setTasks(workspace?.tasks || []);
        const moods = workspace?.moodHistory || [];
        setMoodHistory(moods);
        if (moods.length > 0) {
          setCurrentMoodKey(moods[moods.length - 1].moodKey);
        }
        setJournals(workspace?.journals || []);
        setStudyPlanner(workspace?.studyPlanner || []);
        setWaterLogs(workspace?.waterLogs || []);
        setCycleLog(workspace?.cycleLog || null);

        if (workspace?.routineItems === null) {
          setRoutineItems(DEFAULT_ROUTINE_ITEMS);
        } else if (workspace.routineItems.length === 0) {
          try {
            const seeded = await seedDefaultRoutineRecords(
              authUser.id,
              DEFAULT_ROUTINE_ITEMS
            );
            setRoutineItems(seeded);
          } catch {
            setRoutineItems(DEFAULT_ROUTINE_ITEMS);
          }
        } else {
          setRoutineItems(workspace.routineItems);
        }

        setIsAuthenticated(true);
      } catch (err) {
        showToast(err.message || 'Could not load your Glowly workspace.');
      } finally {
        setAuthLoading(false);
      }
    },
    [showToast]
  );

  // Sync Supabase Auth session
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let mounted = true;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      hydrateFromSupabase(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      hydrateFromSupabase(session?.user ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [hydrateFromSupabase]);

  // Persist local demo state only when Supabase is not configured
  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          isAuthenticated,
          user,
          tasks,
          moodHistory,
          currentMoodKey,
          journals,
          studyPlanner,
          waterLogs,
          routineItems,
          cycleLog,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    isAuthenticated,
    user,
    tasks,
    moodHistory,
    currentMoodKey,
    journals,
    studyPlanner,
    waterLogs,
    routineItems,
    cycleLog,
  ]);

  // Derived metrics
  const completedTasksCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks]
  );

  const wellnessScore = useMemo(() => {
    if (tasks.length === 0) return 0;
    return Math.round((completedTasksCount / tasks.length) * 100);
  }, [tasks.length, completedTasksCount]);

  const waterConsumedMl = useMemo(
    () => waterLogs.reduce((sum, l) => sum + (l.amountMl || 0), 0),
    [waterLogs]
  );

  const waterGoalMl = user.waterGoalMl || 3000;
  const waterRemainingMl = Math.max(0, waterGoalMl - waterConsumedMl);

  const currentMood = useMemo(
    () => MOOD_OPTIONS.find((m) => m.key === currentMoodKey) || MOOD_OPTIONS[1],
    [currentMoodKey]
  );

  const dailyQuote = DAILY_QUOTES[0];

  // Routine & Hydration Alarm Scheduler (checks every 30s while app is open)
  useEffect(() => {
    if (!isAuthenticated) return undefined;

    const checkAlarms = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHm = `${hh}:${mm}`;
      const todayIso = now.toISOString().slice(0, 10);

      routineItems.forEach((item) => {
        if (!item.alarmEnabled || item.doneDate === todayIso) return;

        let shouldTrigger = item.timeStr === currentHm;

        // Interval-based Water Reminder between wakeTime and sleepTime
        if (item.intervalHours && mm === '00') {
          const wakeH = Number((user.wakeTime || '08:00').split(':')[0]);
          const sleepH = Number((user.sleepTime || '22:00').split(':')[0]);
          const curH = now.getHours();
          if (curH >= wakeH && curH <= sleepH && (curH - wakeH) % item.intervalHours === 0) {
            shouldTrigger = true;
          }
        }

        if (!shouldTrigger) return;

        const key = `${item.id}_${todayIso}_${currentHm}`;
        if (lastTriggeredRef.current[key]) return;
        lastTriggeredRef.current[key] = true;

        const leftLiters = (waterRemainingMl / 1000).toFixed(1);
        const body =
          item.category === 'Hydration'
            ? `Bestie, time for water! ${leftLiters}L left 💧`
            : `${item.title} time! Fuel up ✨`;

        playAlarmChime(user.alarmTone || 'lofi_sparkle', isMuted);
        showToast(body);

        if (
          typeof window !== 'undefined' &&
          'Notification' in window &&
          Notification.permission === 'granted'
        ) {
          try {
            new Notification('Glowly Reminder ✨', {
              body,
              icon: '/pwa-192x192.png',
            });
          } catch {
            // Ignore notification errors in unsupported contexts
          }
        }
      });
    };

    const timer = setInterval(checkAlarms, 30000);
    return () => clearInterval(timer);
  }, [
    isAuthenticated,
    routineItems,
    user.wakeTime,
    user.sleepTime,
    user.alarmTone,
    isMuted,
    waterRemainingMl,
    showToast,
  ]);

  // Auth actions
  const login = async ({ email, password, fullName }) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      showToast('Welcome back to Glowly! ✨');
      return { requiresEmailConfirmation: false };
    }

    setUser((prev) => ({
      ...prev,
      email: email || prev.email,
      fullName: fullName || prev.fullName,
    }));
    setIsAuthenticated(true);
    showToast('Welcome back to Glowly! ✨');
    return { requiresEmailConfirmation: false };
  };

  const signup = async ({ fullName, email, password }) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim() || 'Glowly Friend',
          },
        },
      });
      if (error) throw error;
      if (!data.session) {
        showToast('Check your email to confirm your account 💌');
        return { requiresEmailConfirmation: true };
      }
      showToast('Account created! Let’s glow today ✨');
      return { requiresEmailConfirmation: false };
    }

    setUser({
      id: `usr_${Date.now()}`,
      fullName: fullName.trim() || 'Glowly Friend',
      email: email.trim(),
      bio: 'Dream Big • Study Hard • Stay Happy',
      avatarUrl: '',
      streakDays: 1,
      focusAreas: [],
      gender: 'Prefer not to say',
      waterGoalMl: 3000,
      wakeTime: '08:00',
      sleepTime: '22:30',
      alarmTone: 'lofi_sparkle',
    });
    setIsAuthenticated(true);
    showToast('Account created! Let’s glow today ✨');
    return { requiresEmailConfirmation: false };
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    setIsAuthenticated(false);
    showToast('Logged out safely. See you soon!');
  };

  const updateProfile = async (updates) => {
    const prevUser = user;
    setUser((prev) => ({ ...prev, ...updates }));

    if (isSupabaseConfigured && user.id) {
      try {
        await updateUserProfile(user.id, { ...prevUser, ...updates });
      } catch (err) {
        setUser(prevUser);
        showToast(err.message || 'Failed to update profile');
        return;
      }
    }
    showToast('Profile updated!');
  };

  const saveFocusAreas = async (focusAreas, extraSettings = {}) => {
    const prevUser = user;
    setUser((prev) => ({ ...prev, focusAreas, ...extraSettings }));

    if (isSupabaseConfigured && user.id) {
      try {
        await updateUserFocusAreas(user.id, focusAreas);
        if (Object.keys(extraSettings).length > 0) {
          await updateUserWellnessSettings(user.id, extraSettings);
        }
      } catch (err) {
        setUser(prevUser);
        showToast(err.message || 'Failed to save your goals');
        throw err;
      }
    }
    showToast('Your personalized plan is ready! ✨');
  };

  const updateWellnessSettings = async (settings) => {
    const prevUser = user;
    setUser((prev) => ({ ...prev, ...settings }));

    if (isSupabaseConfigured && user.id) {
      try {
        await updateUserWellnessSettings(user.id, settings);
      } catch (err) {
        setUser(prevUser);
        showToast(err.message || 'Could not save wellness settings');
        return;
      }
    }
    showToast('Settings saved ✨');
  };

  // Task actions
  const toggleTask = async (taskId) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;
    const nextCompleted = !target.completed;

    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, completed: nextCompleted } : t))
    );

    if (isSupabaseConfigured && user.id) {
      try {
        await updateTaskCompleted(taskId, nextCompleted);
      } catch (err) {
        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, completed: !nextCompleted } : t))
        );
        showToast(err.message || 'Failed to update task');
      }
    }
  };

  const addTask = async ({ title, category = 'Mind', timeEstimate = '10 min' }) => {
    if (isSupabaseConfigured && user.id) {
      try {
        const created = await createTaskRecord(user.id, {
          title: title.trim(),
          category,
          timeEstimate,
        });
        setTasks((prev) => [created, ...prev]);
        showToast('Task added to Self Care ✨');
      } catch (err) {
        showToast(err.message || 'Could not add task');
      }
      return;
    }

    const newTask = {
      id: `t_${Date.now()}`,
      title: title.trim(),
      category,
      completed: false,
      timeEstimate,
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast('Task added to Self Care ✨');
  };

  const deleteTask = async (taskId) => {
    const snapshot = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== taskId));

    if (isSupabaseConfigured && user.id) {
      try {
        await deleteTaskRecord(taskId);
      } catch (err) {
        setTasks(snapshot);
        showToast(err.message || 'Could not delete task');
        return;
      }
    }
    showToast('Task removed');
  };

  // Water actions (Optimistic UI)
  const addWater = async (amountMl) => {
    const tempId = `w_temp_${Date.now()}`;
    const optimisticEntry = { id: tempId, amountMl };
    setWaterLogs((prev) => [...prev, optimisticEntry]);
    showToast(`+${amountMl}ml logged! Keep glowing 💧`);

    if (isSupabaseConfigured && user.id) {
      try {
        const created = await createWaterLogRecord(user.id, amountMl);
        setWaterLogs((prev) =>
          prev.map((item) => (item.id === tempId ? created : item))
        );
      } catch (err) {
        setWaterLogs((prev) => prev.filter((item) => item.id !== tempId));
        showToast(err.message || 'Could not save water log');
      }
    }
  };

  const undoWater = async () => {
    if (waterLogs.length === 0) return;
    const last = waterLogs[waterLogs.length - 1];
    setWaterLogs((prev) => prev.slice(0, -1));

    if (isSupabaseConfigured && user.id && !String(last.id).startsWith('w_temp_')) {
      try {
        await deleteWaterLogRecord(last.id);
      } catch (err) {
        setWaterLogs((prev) => [...prev, last]);
        showToast(err.message || 'Could not undo water log');
        return;
      }
    }
    showToast(`Undid ${last.amountMl}ml`);
  };

  // Routine actions
  const addRoutineItem = async ({ title, timeStr, category = 'Routine', intervalHours = null }) => {
    if (!title.trim()) return;
    if (isSupabaseConfigured && user.id) {
      try {
        const created = await createRoutineItemRecord(user.id, {
          title,
          timeStr,
          category,
          intervalHours,
        });
        setRoutineItems((prev) =>
          [...prev, created].sort((a, b) => a.timeStr.localeCompare(b.timeStr))
        );
        showToast('Routine added ✨');
      } catch (err) {
        showToast(err.message || 'Could not add routine');
      }
      return;
    }

    const newItem = {
      id: `r_${Date.now()}`,
      title: title.trim(),
      timeStr: timeStr || '09:00',
      alarmEnabled: true,
      doneDate: null,
      category,
      intervalHours,
    };
    setRoutineItems((prev) =>
      [...prev, newItem].sort((a, b) => a.timeStr.localeCompare(b.timeStr))
    );
    showToast('Routine added ✨');
  };

  const toggleRoutineAlarm = async (id) => {
    const target = routineItems.find((i) => i.id === id);
    if (!target) return;
    const next = !target.alarmEnabled;

    setRoutineItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, alarmEnabled: next } : i))
    );

    if (isSupabaseConfigured && user.id && !String(id).startsWith('r')) {
      try {
        await updateRoutineItemRecord(id, { alarmEnabled: next });
      } catch {
        setRoutineItems((prev) =>
          prev.map((i) => (i.id === id ? { ...i, alarmEnabled: !next } : i))
        );
      }
    }
  };

  const toggleRoutineDone = async (id) => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const target = routineItems.find((i) => i.id === id);
    if (!target) return;
    const nextDone = target.doneDate === todayIso ? null : todayIso;

    setRoutineItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, doneDate: nextDone } : i))
    );

    if (isSupabaseConfigured && user.id && !String(id).startsWith('r')) {
      try {
        await updateRoutineItemRecord(id, { doneDate: nextDone });
      } catch {
        setRoutineItems((prev) =>
          prev.map((i) => (i.id === id ? { ...i, doneDate: target.doneDate } : i))
        );
      }
    }
  };

  const updateRoutineTime = async (id, timeStr) => {
    setRoutineItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, timeStr } : i))
        .sort((a, b) => a.timeStr.localeCompare(b.timeStr))
    );

    if (isSupabaseConfigured && user.id && !String(id).startsWith('r')) {
      try {
        await updateRoutineItemRecord(id, { timeStr });
      } catch {
        // Ignore silent sync error
      }
    }
  };

  const updateRoutineInterval = async (id, intervalHours) => {
    setRoutineItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, intervalHours } : i))
    );

    if (isSupabaseConfigured && user.id && !String(id).startsWith('r')) {
      try {
        await updateRoutineItemRecord(id, { intervalHours });
      } catch {
        // Ignore silent sync error
      }
    }
  };

  const deleteRoutineItem = async (id) => {
    const snapshot = routineItems;
    setRoutineItems((prev) => prev.filter((i) => i.id !== id));

    if (isSupabaseConfigured && user.id && !String(id).startsWith('r')) {
      try {
        await deleteRoutineItemRecord(id);
      } catch (err) {
        setRoutineItems(snapshot);
        showToast(err.message || 'Could not remove routine');
        return;
      }
    }
    showToast('Routine removed');
  };

  // Cycle Care actions
  const saveCycleLog = async ({ lastPeriodStart, cycleLength }) => {
    const prev = cycleLog;
    setCycleLog({ lastPeriodStart, cycleLength: Number(cycleLength) || 28 });

    if (isSupabaseConfigured && user.id) {
      try {
        const savedCycle = await upsertCycleLogRecord(user.id, {
          lastPeriodStart,
          cycleLength: Number(cycleLength) || 28,
        });
        setCycleLog(savedCycle);
      } catch (err) {
        setCycleLog(prev);
        showToast(err.message || 'Could not save cycle log');
        return;
      }
    }
    showToast('Cycle log updated 💜');
  };

  const requestNotificationPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      showToast('Browser notifications are not supported here.');
      return 'unsupported';
    }
    const result = await Notification.requestPermission();
    if (result === 'granted') {
      showToast('Reminders enabled! 🔔');
    } else {
      showToast('Notification permission not granted.');
    }
    return result;
  };

  // Mood actions
  const logMood = async ({ moodKey, note }) => {
    const moodObj = MOOD_OPTIONS.find((m) => m.key === moodKey) || MOOD_OPTIONS[0];
    setCurrentMoodKey(moodObj.key);

    if (isSupabaseConfigured && user.id) {
      try {
        const savedMood = await upsertMoodLog(user.id, {
          moodKey: moodObj.key,
          score: moodObj.score,
          note: note.trim() || moodObj.vibeText,
        });
        setMoodHistory((prev) => {
          const idx = prev.findIndex((item) => item.loggedDate === savedMood.loggedDate);
          if (idx !== -1) {
            const copy = [...prev];
            copy[idx] = savedMood;
            return copy;
          }
          return [...prev.slice(-6), savedMood];
        });
        showToast(`Mood saved: ${moodObj.label} ${moodObj.emoji}`);
      } catch (err) {
        showToast(err.message || 'Could not save mood');
      }
      return;
    }

    const todayLabel = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    const todayDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

    setMoodHistory((prev) => {
      const idx = prev.findIndex((item) => item.day === todayLabel);
      const entry = {
        id: `m_${Date.now()}`,
        day: todayLabel,
        moodKey: moodObj.key,
        score: moodObj.score,
        note: note.trim() || moodObj.vibeText,
        date: todayDate,
      };
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = entry;
        return copy;
      }
      return [...prev.slice(1), entry];
    });

    showToast(`Mood saved: ${moodObj.label} ${moodObj.emoji}`);
  };

  // Journal actions
  const addJournal = async ({ title, body, moodTag }) => {
    if (isSupabaseConfigured && user.id) {
      try {
        const created = await createJournalRecord(user.id, {
          title: title.trim(),
          body: body.trim(),
          moodTag: moodTag || currentMoodKey,
        });
        setJournals((prev) => [created, ...prev]);
        showToast('Journal entry saved 💜');
      } catch (err) {
        showToast(err.message || 'Could not save journal entry');
      }
      return;
    }

    const entry = {
      id: `j_${Date.now()}`,
      title: title.trim(),
      body: body.trim(),
      moodTag: moodTag || currentMoodKey,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setJournals((prev) => [entry, ...prev]);
    showToast('Journal entry saved 💜');
  };

  const deleteJournal = async (id) => {
    const snapshot = journals;
    setJournals((prev) => prev.filter((j) => j.id !== id));

    if (isSupabaseConfigured && user.id) {
      try {
        await deleteJournalRecord(id);
      } catch (err) {
        setJournals(snapshot);
        showToast(err.message || 'Could not delete journal entry');
        return;
      }
    }
    showToast('Journal entry deleted');
  };

  // Study planner actions
  const toggleStudyItem = async (id) => {
    const target = studyPlanner.find((i) => i.id === id);
    if (!target) return;
    const nextDone = !target.done;

    setStudyPlanner((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: nextDone } : item))
    );

    if (isSupabaseConfigured && user.id) {
      try {
        await updateStudyPlannerItem(id, nextDone);
      } catch (err) {
        setStudyPlanner((prev) =>
          prev.map((item) => (item.id === id ? { ...item, done: !nextDone } : item))
        );
        showToast(err.message || 'Could not update study item');
      }
    }
  };

  const value = {
    authLoading,
    isSupabaseConfigured,
    isAuthenticated,
    user,
    tasks,
    moodHistory,
    currentMood,
    currentMoodKey,
    journals,
    studyPlanner,
    dailyQuote,
    wellnessScore,
    completedTasksCount,
    waterLogs,
    waterConsumedMl,
    waterGoalMl,
    waterRemainingMl,
    routineItems,
    cycleLog,
    isMuted,
    setIsMuted,
    isQuickAddOpen,
    setIsQuickAddOpen,
    toast,
    showToast,
    login,
    signup,
    logout,
    updateProfile,
    saveFocusAreas,
    updateWellnessSettings,
    toggleTask,
    addTask,
    deleteTask,
    addWater,
    undoWater,
    addRoutineItem,
    toggleRoutineAlarm,
    toggleRoutineDone,
    updateRoutineTime,
    updateRoutineInterval,
    deleteRoutineItem,
    saveCycleLog,
    requestNotificationPermission,
    logMood,
    addJournal,
    deleteJournal,
    toggleStudyItem,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
