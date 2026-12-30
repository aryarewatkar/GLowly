import { supabase } from '../lib/supabase';

function formatMoodRow(row) {
  const dateObj = new Date(`${row.logged_date}T00:00:00`);
  return {
    id: row.id,
    day: dateObj.toLocaleDateString('en-US', { weekday: 'short' }),
    date: dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    loggedDate: row.logged_date,
    moodKey: row.mood_key,
    score: row.score,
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
    title: row.title,
    body: row.body,
    moodTag: row.mood_tag,
    date: new Date(row.created_at).toLocaleDateString('en-US', {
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
      full_name: updates.fullName,
      bio: updates.bio,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);
  if (error) throw error;
}

export async function updateUserFocusAreas(userId, focusAreas) {
  const { error } = await supabase
    .from('profiles')
    .update({
      focus_areas: focusAreas,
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
      title,
      category,
      completed: false,
      time_estimate: timeEstimate,
    })
    .select()
    .single();
  if (error) throw error;
  return formatTaskRow(data);
}

export async function updateTaskCompleted(taskId, completed) {
  const { error } = await supabase
    .from('tasks')
    .update({ completed })
    .eq('id', taskId);
  if (error) throw error;
}

export async function deleteTaskRecord(taskId) {
  const { error } = await supabase.from('tasks').delete().eq('id', taskId);
  if (error) throw error;
}

export async function upsertMoodLog(userId, { moodKey, score, note }) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const { data, error } = await supabase
    .from('mood_logs')
    .upsert(
      {
        user_id: userId,
        mood_key: moodKey,
        score,
        note,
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
      title,
      body,
      mood_tag: moodTag,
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
    .update({ done })
    .eq('id', itemId);
  if (error) throw error;
}
