-- ============================================================================
-- Glowly: Permanent Schema Alignment & Constraint Fix
-- Safe to run multiple times in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Ensure all columns used by the frontend exist
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS full_name text DEFAULT 'Glowly Friend';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS bio text DEFAULT 'Dream Big • Study Hard • Stay Happy';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url text DEFAULT '';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS streak_days integer DEFAULT 1;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS focus_areas text[] DEFAULT '{}';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS updated_at timestamptz DEFAULT now();

ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS category text DEFAULT 'Mind';
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS completed boolean DEFAULT false;
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS time_estimate text DEFAULT '10 min';
ALTER TABLE public.tasks ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now();

ALTER TABLE public.mood_logs ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.mood_logs ADD COLUMN IF NOT EXISTS mood_key text DEFAULT 'Calm';
ALTER TABLE public.mood_logs ADD COLUMN IF NOT EXISTS mood_type text DEFAULT 'Calm';
ALTER TABLE public.mood_logs ADD COLUMN IF NOT EXISTS score integer DEFAULT 4;
ALTER TABLE public.mood_logs ADD COLUMN IF NOT EXISTS note text DEFAULT '';
ALTER TABLE public.mood_logs ADD COLUMN IF NOT EXISTS logged_date date DEFAULT current_date;
ALTER TABLE public.mood_logs ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now();

ALTER TABLE public.journals ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.journals ADD COLUMN IF NOT EXISTS title text DEFAULT 'Untitled';
ALTER TABLE public.journals ADD COLUMN IF NOT EXISTS body text DEFAULT '';
ALTER TABLE public.journals ADD COLUMN IF NOT EXISTS mood_tag text DEFAULT 'Calm';
ALTER TABLE public.journals ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now();

ALTER TABLE public.study_planner_items ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.study_planner_items ADD COLUMN IF NOT EXISTS title text;
ALTER TABLE public.study_planner_items ADD COLUMN IF NOT EXISTS done boolean DEFAULT false;
ALTER TABLE public.study_planner_items ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now();

-- 2. Drop strict NOT NULL / CHECK constraints on legacy/alternate columns if they exist
DO $$
DECLARE
  col_name text;
BEGIN
  -- Relax alternate/legacy columns on mood_logs
  FOREACH col_name IN ARRAY ARRAY['mood_type', 'mood', 'mood_key', 'note'] LOOP
    IF EXISTS (
      SELECT 1 FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'mood_logs' AND column_name = col_name
    ) THEN
      EXECUTE format('ALTER TABLE public.mood_logs ALTER COLUMN %I DROP NOT NULL', col_name);
    END IF;
  END LOOP;

  -- Relax alternate/legacy columns on journals (e.g. content vs body)
  FOREACH col_name IN ARRAY ARRAY['content', 'body', 'mood_tag'] LOOP
    IF EXISTS (
      SELECT 1 FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'journals' AND column_name = col_name
    ) THEN
      EXECUTE format('ALTER TABLE public.journals ALTER COLUMN %I DROP NOT NULL', col_name);
    END IF;
  END LOOP;

  -- Drop any restrictive CHECK constraints on mood_logs
  IF EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.mood_logs'::regclass AND contype = 'c'
  ) THEN
    FOR col_name IN
      SELECT conname FROM pg_constraint
      WHERE conrelid = 'public.mood_logs'::regclass AND contype = 'c'
    LOOP
      EXECUTE format('ALTER TABLE public.mood_logs DROP CONSTRAINT IF EXISTS %I', col_name);
    END LOOP;
  END IF;
END $$;

-- 3. Ensure unique constraint on mood_logs (user_id, logged_date) for upsert
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.mood_logs'::regclass
      AND contype = 'u'
      AND conkey = (
        SELECT array_agg(attnum ORDER BY attnum)
        FROM pg_attribute
        WHERE attrelid = 'public.mood_logs'::regclass
          AND attname IN ('user_id', 'logged_date')
      )
  ) THEN
    ALTER TABLE public.mood_logs
      ADD CONSTRAINT mood_logs_user_id_logged_date_key UNIQUE (user_id, logged_date);
  END IF;
END $$;

-- 4. Refresh PostgREST schema cache
NOTIFY pgrst, 'reload schema';
