<div align="center">

# ✨ Glowly — Your Calm Daily Space

*Create your calm daily space • Track moods • Build mindful habits*

[![Live Demo](https://img.shields.io/badge/Live_Demo-glowly--beta.vercel.app-7C3AED?style=for-the-badge&logo=vercel&logoColor=white)](https://glowly-beta.vercel.app)

![React](https://img.shields.io/badge/React-19-7C3AED?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-A78BFA?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-C4B5FD?style=flat-square&logo=tailwindcss&logoColor=1F1A2E)
![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_PostgreSQL-7C3AED?style=flat-square&logo=supabase&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-Analytics-A78BFA?style=flat-square)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-C4B5FD?style=flat-square&logo=vercel&logoColor=1F1A2E)

</div>

---

## 🌸 About Glowly

**Glowly** is a mobile-first, multi-user self-care, mood tracking, and daily productivity web application designed around a soothing soft-lavender aesthetic.

It gives you one quiet, uncluttered corner to check in with your emotions, build gentle daily habits across health, mind, beauty, and study, reflect in a private journal, and visualize your weekly wellness rhythm.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| **😊 Mood Tracker** | Log daily moods (`Happy`, `Calm`, `Okay`, `Sad`, `Stressed`) with personal reflection notes and 7-day trend insights. |
| **🌿 Self-Care & Tasks** | Category-filtered daily habits (`Health`, `Mind`, `Beauty`, `Study`) with live completion progress and wellness scoring. |
| **📖 Mindful Journal** | Private, timestamped journal entries tagged with your mood so you can reflect on your days safely. |
| **🎓 Study Planner** | Focus checklists and personalized goal recommendations tailored to your selected focus areas. |
| **📊 Interactive Analytics** | Smooth, responsive Recharts bar and area charts tracking weekly mood patterns and wellness consistency. |
| **🔐 Secure Auth & RLS** | Multi-user Sign Up / Log In powered by Supabase Auth and strict Row Level Security (RLS) so every user only sees their own data. |
| **📱 Cross-Device UI** | Soft lavender mobile-first layout with a fixed desktop sidebar, safe-area mobile bottom navigation, and quick-add modal. |

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React (Vite), Tailwind CSS, React Router DOM, Recharts, Framer Motion, Lucide Icons |
| **Backend & Database** | Supabase (PostgreSQL, Auth, Row Level Security) |
| **Deployment** | Vercel ([glowly-beta.vercel.app](https://glowly-beta.vercel.app)) |

---

## 🗄️ Database Architecture

Glowly uses five PostgreSQL tables in Supabase, each protected by **Row Level Security (`auth.uid()`)** and supported by an automatic sign-up trigger (`on_auth_user_created`) that initializes new user profiles and starter items:

- **`profiles`** — User display name, bio, streak days, and personalized `focus_areas`.
- **`mood_logs`** — Daily mood check-ins (`mood_key` / `mood_type`, `score`, `note`, `logged_date`) upserted once per day.
- **`tasks`** — Daily self-care & wellness tasks with category, duration, and completion state.
- **`journals`** — Private reflection entries with title, body, mood tag, and timestamps.
- **`study_planner_items`** — Synced study & focus checklist items.

---

## 🚀 Local Setup & Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/aryarewatkar/GLowly.git
   cd GLowly
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env` and add your Supabase project credentials:

   ```bash
   cp .env.example .env
   ```

   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up the Supabase database**

   Run `fix_all_schema.sql` or `final_schema_fix.sql` in your **Supabase Dashboard → SQL Editor** to create tables, RLS policies, and triggers.

5. **Start the development server**

   ```bash
   npm run dev
   ```

---

<div align="center">

Made with 💜 by **[Arya Rewatkar](https://github.com/aryarewatkar/GLowly)**

*Plan • Care • Be Happy*

</div>
