<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:EDE9FE,50:C4B5FD,100:A78BFA&height=200&section=header&text=Glowly&fontSize=56&fontColor=4C1D95&animation=fadeIn&fontAlignY=38&desc=Create%20your%20calm%20daily%20space&descAlignY=58&descSize=18&descColor=5B21B6" width="100%" />
</div>

<div align="center">

*Plan • Care • Be Happy*

<br />

[![Live Demo](https://img.shields.io/badge/✨_Open_Glowly-glowly--beta.vercel.app-7C3AED?style=for-the-badge)](https://glowly-beta.vercel.app)

<br />

![React](https://img.shields.io/badge/React-EDE9FE?style=flat-square&logo=react&logoColor=7C3AED)
![Vite](https://img.shields.io/badge/Vite-EDE9FE?style=flat-square&logo=vite&logoColor=7C3AED)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-EDE9FE?style=flat-square&logo=tailwindcss&logoColor=7C3AED)
![Supabase](https://img.shields.io/badge/Supabase-EDE9FE?style=flat-square&logo=supabase&logoColor=7C3AED)
![Recharts](https://img.shields.io/badge/Recharts-EDE9FE?style=flat-square)
![Vercel](https://img.shields.io/badge/Vercel-EDE9FE?style=flat-square&logo=vercel&logoColor=7C3AED)

</div>

<br />

> **“Take care of yourself, you deserve it.”**  
> A quiet, soft-lavender corner to track your mood, build gentle daily habits, and reflect on what makes you feel your best.

<br />

### 🌸 Inside Glowly

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>😊 Mood Check-Ins</strong><br />
      <sub>Tap how you feel — <i>Happy, Calm, Okay, Sad,</i> or <i>Stressed</i> — add a quick reflection, and watch your 7-day emotional rhythm unfold.</sub>
    </td>
    <td width="50%" valign="top">
      <strong>🌿 Gentle Self-Care</strong><br />
      <sub>Curated daily habits across <i>Health, Mind, Beauty,</i> and <i>Study</i> that update your live wellness ring as you check them off.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>📖 Private Journal</strong><br />
      <sub>Timestamped, mood-tagged entries stored safely under your own account with Supabase Row Level Security.</sub>
    </td>
    <td width="50%" valign="top">
      <strong>🎯 Personalized Plan</strong><br />
      <sub>Choose your focus areas right after sign-up and receive tailored daily tips and one-click tasks on your dashboard.</sub>
    </td>
  </tr>
</table>

<br />

### 🫧 Crafted With

- **Interface** — `React` · `Vite` · `Tailwind CSS` · `Framer Motion` · `Recharts` · `Lucide Icons`
- **Backend & Auth** — `Supabase Auth` · `PostgreSQL` · `Row Level Security (RLS)`
- **Hosting** — `Vercel` ([glowly-beta.vercel.app](https://glowly-beta.vercel.app))

<br />

### 🌷 Data & Privacy

Every user's space is isolated with `auth.uid()` Row Level Security across five tables:

`profiles` · `mood_logs` · `tasks` · `journals` · `study_planner_items`

<br />

### 🪄 Run Locally

```bash
# 1. Clone & install
git clone https://github.com/aryarewatkar/GLowly.git
cd GLowly
npm install

# 2. Add your Supabase keys
cp .env.example .env
# VITE_SUPABASE_URL=your_supabase_project_url
# VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# 3. Start Glowly
npm run dev
```

<sub>Run <code>fix_all_schema.sql</code> or <code>final_schema_fix.sql</code> in your Supabase SQL Editor before signing up locally.</sub>

<br />

<div align="center">

made with 💜 by **[Arya Rewatkar](https://github.com/aryarewatkar/GLowly)**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:EDE9FE,50:C4B5FD,100:A78BFA&height=100&section=footer" width="100%" />

</div>
