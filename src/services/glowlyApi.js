import { supabase } from '../lib/supabase';

function formatMoodRow(row) {
  const dateStr =
    row.logged_date ||
    new Date(row.created_at || Date.now()).toISOString().slice(0, 10);
  const dateObj = new Date(`${dateStr}T00:00:00`);
  return {
    id: row.id,
    day: dateObj.toLocaleDateString('en-US', { weekday: 'short' }),
    date: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    loggedDate: dateStr,
    moodKey: row.mood_key || row.mood_type || row.mood || 'Calm',
    score: row.score ?? 4,
    note: row.note || '',
  };
}

function formatTaskRow(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    completed: row.completed,
    timeEstimate: row.time_estimate || '10 min',
  };
}

function formatJournalRow(row) {
  return {
    id: row.id,
    title: row.title || 'Untitled',
    body: row.body ?? row.content ?? '',
    moodTag: row.mood_tag || 'Calm',
    date: new Date(row.created_at || Date.now()).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
  };
}

function formatRoutineRow(row) {
  return {
    id: row.id,
    title: row.title,
    timeStr: row.time_str || '08:30',
    alarmEnabled: row.alarm_enabled ?? true,
    doneDate: row.done_date || null,
    category: row.category || 'Routine',
    intervalHours: row.interval_hours ?? null,
  };
}

export async function fetchUserWorkspace(userId) {
  if (!supabase) return null;
  const todayIso = new Date().toISOString().slice(0, 10);

  const [
    profileRes,
    tasksRes,
    moodsRes,
    journalsRes,
    studyRes,
    waterRes,
    routineRes,
    cycleRes,
  ] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),
    supabase
      .from('mood_logs')
      .select('*')
      .eq('user_id', userId)
      .order('logged_date', { ascending: true })
      .limit(7),
    supabase
      .from('journals')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false }),
    supabase
      .from('study_planner_items')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true }),
    supabase
      .from('water_logs')
      .select('*')
      .eq('user_id', userId)
      .eq('logged_date', todayIso)
      .order('created_at', { ascending: true }),
    supabase
      .from('routine_items')
      .select('*')
      .eq('user_id', userId)
      .order('time_str', { ascending: true }),
    supabase.from('cycle_logs').select('*').eq('user_id', userId).maybeSingle(),
  ]);

  if (profileRes.error) throw profileRes.error;
  if (tasksRes.error) throw tasksRes.error;
  if (moodsRes.error) throw moodsRes.error;
  if (journalsRes.error) throw journalsRes.error;
  if (studyRes.error) throw studyRes.error;

  return {
    profile: profileRes.data
      ? {
          id: profileRes.data.id,
          fullName: profileRes.data.full_name,
          email: profileRes.data.email || '',
          bio: profileRes.data.bio,
          avatarUrl: profileRes.data.avatar_url || '',
          streakDays: profileRes.data.streak_days ?? 1,
          focusAreas: Array.isArray(profileRes.data.focus_areas)
            ? profileRes.data.focus_areas
            : [],
          gender: profileRes.data.gender || 'Prefer not to say',
          waterGoalMl: profileRes.data.water_goal_ml ?? 3000,
          wakeTime: profileRes.data.wake_time || '08:00',
          sleepTime: profileRes.data.sleep_time || '22:30',
          alarmTone: profileRes.data.alarm_tone || 'lofi_sparkle',
        }
      : null,
    tasks: (tasksRes.data || []).map(formatTaskRow),
    moodHistory: (moodsRes.data || []).map(formatMoodRow),
    journals: (journalsRes.data || []).map(formatJournalRow),
    studyPlanner: (studyRes.data || []).map((s) => ({
      id: s.id,
      title: s.title,
      done: s.done,
    })),
    waterLogs: waterRes.error
      ? []
      : (waterRes.data || []).map((w) => ({
          id: w.id,
          amountMl: w.amount_ml,
          loggedDate: w.logged_date,
        })),
    routineItems: routineRes.error
      ? null
      : (routineRes.data || []).map(formatRoutineRow),
    cycleLog:
      cycleRes.error || !cycleRes.data
        ? null
        : {
            id: cycleRes.data.id,
            lastPeriodStart: cycleRes.data.last_period_start,
            cycleLength: cycleRes.data.cycle_length ?? 28,
          },
  };
}

export async function updateUserProfile(userId, updates) {
  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: updates.fullName || 'Glowly Friend',
      bio: updates.bio ?? '',
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);
  if (error) throw error;
}

export async function updateUserFocusAreas(userId, focusAreas) {
  const { error } = await supabase
    .from('profiles')
    .update({
      focus_areas: Array.isArray(focusAreas) ? focusAreas : [],
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);
  if (error) throw error;
}

export async function updateUserWellnessSettings(userId, settings) {
  const payload = {
    updated_at: new Date().toISOString(),
  };
  if (settings.gender !== undefined) payload.gender = settings.gender;
  if (settings.waterGoalMl !== undefined) payload.water_goal_ml = settings.waterGoalMl;
  if (settings.wakeTime !== undefined) payload.wake_time = settings.wakeTime;
  if (settings.sleepTime !== undefined) payload.sleep_time = settings.sleepTime;
  if (settings.alarmTone !== undefined) payload.alarm_tone = settings.alarmTone;

  const { error } = await supabase.from('profiles').update(payload).eq('id', userId);
  if (error) throw error;
}

export async function createTaskRecord(userId, { title, category, timeEstimate }) {
  const { data, error } = await supabase
    .from('tasks')
    .insert({
      user_id: userId,
      title: (title || '').trim() || 'Self-care task',
      category: category || 'Mind',
      completed: false,
      time_estimate: timeEstimate || '10 min',
    })
    .select()
    .single();
  if (error) throw error;
  return formatTaskRow(data);
}

export async function updateTaskCompleted(taskId, completed) {
  const { error } = await supabase
    .from('tasks')
    .update({ completed: Boolean(completed) })
    .eq('id', taskId);
  if (error) throw error;
}

export async function deleteTaskRecord(taskId) {
  const { error } = await supabase.from('tasks').delete().eq('id', taskId);
  if (error) throw error;
}

export async function upsertMoodLog(userId, { moodKey, score, note }) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const resolvedMood = moodKey || 'Calm';
  const resolvedScore = Number.isFinite(score) ? score : 4;
  const { data, error } = await supabase
    .from('mood_logs')
    .upsert(
      {
        user_id: userId,
        mood_key: resolvedMood,
        mood_type: resolvedMood,
        score: resolvedScore,
        note: note ?? '',
        logged_date: todayIso,
      },
      { onConflict: 'user_id,logged_date' }
    )
    .select()
    .single();
  if (error) throw error;
  return formatMoodRow(data);
}

export async function createJournalRecord(userId, { title, body, moodTag }) {
  const { data, error } = await supabase
    .from('journals')
    .insert({
      user_id: userId,
      title: (title || '').trim() || 'Untitled Entry',
      body: (body || '').trim(),
      mood_tag: moodTag || 'Calm',
    })
    .select()
    .single();
  if (error) throw error;
  return formatJournalRow(data);
}

export async function deleteJournalRecord(journalId) {
  const { error } = await supabase.from('journals').delete().eq('id', journalId);
  if (error) throw error;
}

export async function updateStudyPlannerItem(itemId, done) {
  const { error } = await supabase
    .from('study_planner_items')
    .update({ done: Boolean(done) })
    .eq('id', itemId);
  if (error) throw error;
}

// Hydration API
export async function createWaterLogRecord(userId, amountMl) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const { data, error } = await supabase
    .from('water_logs')
    .insert({
      user_id: userId,
      amount_ml: amountMl,
      logged_date: todayIso,
    })
    .select()
    .single();
  if (error) throw error;
  return {
    id: data.id,
    amountMl: data.amount_ml,
    loggedDate: data.logged_date,
  };
}

export async function deleteWaterLogRecord(logId) {
  const { error } = await supabase.from('water_logs').delete().eq('id', logId);
  if (error) throw error;
}

// Routine API
export async function seedDefaultRoutineRecords(userId, items) {
  const rows = items.map((item) => ({
    user_id: userId,
    title: item.title,
    time_str: item.timeStr,
    alarm_enabled: item.alarmEnabled ?? true,
    category: item.category || 'Routine',
    interval_hours: item.intervalHours ?? null,
  }));
  const { data, error } = await supabase
    .from('routine_items')
    .insert(rows)
    .select();
  if (error) throw error;
  return (data || []).map(formatRoutineRow);
}

export async function createRoutineItemRecord(userId, item) {
  const { data, error } = await supabase
    .from('routine_items')
    .insert({
      user_id: userId,
      title: item.title.trim(),
      time_str: item.timeStr || '09:00',
      alarm_enabled: item.alarmEnabled ?? true,
      category: item.category || 'Routine',
      interval_hours: item.intervalHours ?? null,
    })
    .select()
    .single();
  if (error) throw error;
  return formatRoutineRow(data);
}

export async function updateRoutineItemRecord(itemId, updates) {
  const payload = {};
  if (updates.title !== undefined) payload.title = updates.title;
  if (updates.timeStr !== undefined) payload.time_str = updates.timeStr;
  if (updates.alarmEnabled !== undefined) payload.alarm_enabled = updates.alarmEnabled;
  if (updates.doneDate !== undefined) payload.done_date = updates.doneDate;
  if (updates.intervalHours !== undefined) payload.interval_hours = updates.intervalHours;

  const { error } = await supabase
    .from('routine_items')
    .update(payload)
    .eq('id', itemId);
  if (error) throw error;
}

export async function deleteRoutineItemRecord(itemId) {
  const { error } = await supabase.from('routine_items').delete().eq('id', itemId);
  if (error) throw error;
}

// Cycle Care API
export async function upsertCycleLogRecord(userId, { lastPeriodStart, cycleLength }) {
  const { data, error } = await supabase
    .from('cycle_logs')
    .upsert(
      {
        user_id: userId,
        last_period_start: lastPeriodStart,
        cycle_length: cycleLength,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    )
    .select()
    .single();
  if (error) throw error;
  return {
    id: data.id,
    lastPeriodStart: data.last_period_start,
    cycleLength: data.cycle_length,
  };
}
