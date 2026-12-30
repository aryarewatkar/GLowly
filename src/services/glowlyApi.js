import { supabase } from '../lib/supabase';

function formatMoodRow(row) {
  const dateStr = row.logged_date || new Date(row.created_at || Date.now()).toISOString().slice(0, 10);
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

export async function fetchUserWorkspace(userId) {
  if (!supabase) return null;

  const [profileRes, tasksRes, moodsRes, journalsRes, studyRes] =
    await Promise.all([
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
