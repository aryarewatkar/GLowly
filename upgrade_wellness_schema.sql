-- ============================================================================
-- Glowly: Wellness, Hydration, Routine Alarms & Cycle Care Schema Upgrade
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Extend public.profiles with personalization & reminder settings
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS gender text DEFAULT 'Prefer not to say',
  ADD COLUMN IF NOT EXISTS water_goal_ml integer DEFAULT 3000,
  ADD COLUMN IF NOT EXISTS wake_time text DEFAULT '08:00',
  ADD COLUMN IF NOT EXISTS sleep_time text DEFAULT '22:30',
  ADD COLUMN IF NOT EXISTS alarm_tone text DEFAULT 'lofi_sparkle';

-- 2. Daily Hydration Logs
CREATE TABLE IF NOT EXISTS public.water_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount_ml integer NOT NULL CHECK (amount_ml > 0),
  logged_date date NOT NULL DEFAULT current_date,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Custom Daily Routine & Alarm Items
CREATE TABLE IF NOT EXISTS public.routine_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  time_str text NOT NULL DEFAULT '08:30',
  alarm_enabled boolean NOT NULL DEFAULT true,
  done_date date,
  category text NOT NULL DEFAULT 'Routine',
  interval_hours integer,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Cycle / Period Care Logs (for Female profiles)
CREATE TABLE IF NOT EXISTS public.cycle_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  last_period_start date NOT NULL,
  cycle_length integer NOT NULL DEFAULT 28 CHECK (cycle_length BETWEEN 18 AND 45),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id)
);

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_water_logs_user_date ON public.water_logs(user_id, logged_date DESC);
CREATE INDEX IF NOT EXISTS idx_routine_items_user ON public.routine_items(user_id, time_str ASC);
CREATE INDEX IF NOT EXISTS idx_cycle_logs_user ON public.cycle_logs(user_id);

-- 5. Grants for authenticated users
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.water_logs TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.routine_items TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cycle_logs TO authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- 6. Enable Row Level Security & policies
ALTER TABLE public.water_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.routine_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cycle_logs ENABLE ROW LEVEL SECURITY;

-- Water Logs Policies
DROP POLICY IF EXISTS "Users can view own water logs" ON public.water_logs;
CREATE POLICY "Users can view own water logs"
  ON public.water_logs FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own water logs" ON public.water_logs;
CREATE POLICY "Users can insert own water logs"
  ON public.water_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own water logs" ON public.water_logs;
CREATE POLICY "Users can delete own water logs"
  ON public.water_logs FOR DELETE
  USING (auth.uid() = user_id);

-- Routine Items Policies
DROP POLICY IF EXISTS "Users can view own routine items" ON public.routine_items;
CREATE POLICY "Users can view own routine items"
  ON public.routine_items FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own routine items" ON public.routine_items;
CREATE POLICY "Users can insert own routine items"
  ON public.routine_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own routine items" ON public.routine_items;
CREATE POLICY "Users can update own routine items"
  ON public.routine_items FOR UPDATE
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own routine items" ON public.routine_items;
CREATE POLICY "Users can delete own routine items"
  ON public.routine_items FOR DELETE
  USING (auth.uid() = user_id);

-- Cycle Logs Policies
DROP POLICY IF EXISTS "Users can view own cycle logs" ON public.cycle_logs;
CREATE POLICY "Users can view own cycle logs"
  ON public.cycle_logs FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own cycle logs" ON public.cycle_logs;
CREATE POLICY "Users can insert own cycle logs"
  ON public.cycle_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own cycle logs" ON public.cycle_logs;
CREATE POLICY "Users can update own cycle logs"
  ON public.cycle_logs FOR UPDATE
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own cycle logs" ON public.cycle_logs;
CREATE POLICY "Users can delete own cycle logs"
  ON public.cycle_logs FOR DELETE
  USING (auth.uid() = user_id);

-- 7. Refresh PostgREST schema cache
NOTIFY pgrst, 'reload schema';
