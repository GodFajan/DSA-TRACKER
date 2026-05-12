# 🧠 DSA OS — Progress Tracker

> A focused productivity operating system for competitive programmers and backend developers.
> **Streaks. Spaced repetition. Real growth. No fluff.**

Inspired by GitHub, Linear, Notion, and LeetCode — combined.

![Stack](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![DB](https://img.shields.io/badge/MongoDB-6-green?logo=mongodb)
![UI](https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss)
![Charts](https://img.shields.io/badge/Recharts-2-FF6384)
![Theme](https://img.shields.io/badge/Dark%20Mode-Always-1e293b)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Why this exists

Most trackers are glorified todo lists. This one optimizes for **consistency over motivation**, **deep learning over fake progress**, and **structured growth over random grinding**.

Built for a focused journey through:
- 🔥 Aggressive DSA practice (17 core topics, 170 hand-picked Codeforces problems)
- 🐢 Slow & steady backend learning (1 hour/day target)
- 🏆 Weekly AtCoder ABC contest pressure
- 🔁 Spaced-repetition revision to *actually* retain what you learn

---

## 🚀 Features

### 📊 Dashboard
- Personalized greeting + daily motivational quote (rotates every day, 60-quote pool)
- Current streak, longest streak, total problems solved, today's study minutes
- DSA progress % + Backend progress % (dual progress bars)
- **GitHub-style activity heatmap** (15 weeks)
- Weekly consistency bar chart (DSA + backend overlaid)
- Topic mastery cards for all 17 topics
- Next AtCoder ABC contest card with **live countdown timer**
- Auto-generated "Today's Mission" checklist

### 🧩 DSA Tracker — 17 Topics in Strict Order
1. Prefix Sum → 2. Carry Forward → 3. Contribution Technique → 4. Problems → 5. String → 6. Prime Numbers → 7. Recursion → 8. Sorting → 9. Two Pointers → 10. Bit Manipulation → 11. Binary Search → 12. Hashing → 13. Linked List → 14. Stacks → 15. Queues → 16. Binary Tree → **17. OOPS**

Each topic page contains:
- Topic mastery % and per-difficulty breakdown (Easy / Medium / Hard)
- Lecture status (Not Started / In Progress / Completed / Revised)
- Lecture notes (markdown) + watch time tracking
- 5-star self-rated confidence meter
- **10 curated Codeforces problems** per topic (3 Easy / 4 Medium / 3 Hard)
- **"Solve on CF" button** that opens the exact Codeforces problem URL
- Per-problem: solved, bookmark, notes, time taken, solved-alone, hint-used, editorial-needed, revision count
- Filters: all / unsolved / solved / bookmarked

### 🔁 Revision Center (Spaced Repetition)
- After every solve, the system auto-schedules revisions at **+1, +3, +7, +15 days**
- Three sections: **Overdue** / **Today** / **Upcoming**
- One-click "Done" marks a revision complete and increments problem revision count

### 🔥 Streak Engine
- A day counts as "active" if you:
  - Solve at least one problem, OR
  - Study ≥ 20 minutes (DSA or backend), OR
  - Complete a lecture
- Current streak + longest streak tracked
- Visualized in the heatmap calendar

### 🐢 Backend Tracker (1 hour/day pace)
- Today's backend minutes vs 60m goal (visual progress)
- 7-day backend consistency bar chart
- **Lectures**: add, mark status, watch time, delete
- **Projects**: name, description, status
- **APIs**: catalog APIs you've built
- Manual "Log study" button for ad-hoc backend sessions

### 🏆 Contest Section (AtCoder ABC arena)
- 6 upcoming ABCs auto-seeded on first run
- Live countdown timers for each upcoming contest
- One-click "Open" → atcoder.jp
- Log participation: rank, solved count, total problems, penalty, **upsolved**, notes
- Past contests with stats badges

### 📈 Analytics
- Avg solve time, solo accuracy, revision completion rate, total study hours
- **Area chart**: DSA vs Backend study, last 30 days
- **Topic radar chart**: mastery across all 17 topics
- **Difficulty pie chart**: Easy / Medium / Hard distribution
- **Strongest & weakest topics** lists
- **Contest performance line chart** (rank + solved over time)

### 📝 Notes & Mistakes Journal
- 4 types: **Note** / **Mistake** / **Tip** / **Insight** (color-coded)
- Filter by type
- Topic tagging
- Full CRUD

### 🏅 Achievements (12 Badges)
Bronze / Silver / Gold tiers with live progress bars:

| Badge | Goal |
|---|---|
| First Blood 🥉 | Solve your first problem |
| Getting Warm 🥉 | Solve 10 problems |
| Half Century 🥈 | Solve 50 problems |
| Centurion 🥇 | Solve 100 problems |
| Hard Mode 🥈 | Solve your first Hard problem |
| Week Warrior 🥈 | 7-day streak |
| Month of Mastery 🥇 | 30-day streak |
| Revision Master 🥈 | Complete 25 revisions |
| Arena Entered 🥉 | Participate in your first contest |
| Contest Veteran 🥇 | Participate in 5 contests |
| Backend Apprentice 🥈 | Complete 7 backend lectures |
| Topic Crusher 🥇 | Complete all problems in a topic |

### 🔔 Notifications
- Browser notification permission prompt (one-click enable)
- Fires when overdue revisions exist
- Live countdowns for upcoming contests

### ⚙️ Settings
- Edit display name
- Toggle browser notifications

---

## 🎨 Design

- **Always dark, always focused** — coding-aesthetic dark theme
- **Glassmorphism** cards with subtle gradients
- Grid background with radial gradient accents
- **Inter** for UI, **JetBrains Mono** for stats and metadata
- Sky → Cyan → Purple gradient accent system
- Live "pulse" indicators
- Smooth color transitions across all interactive elements

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | JavaScript (JSX) |
| Database | MongoDB (driver, no ORM) |
| Styling | Tailwind CSS + shadcn/ui primitives |
| Charts | Recharts |
| Icons | Lucide React |
| Toasts | Sonner |
| Fonts | Inter + JetBrains Mono (Google Fonts) |

---

## 📂 Project Structure

```
DSA-TRACKER/
├── app/
│   ├── layout.js                 ← Root layout, fonts, toaster
│   ├── globals.css               ← Glassmorphism, grid bg, gradient utilities
│   ├── page.js                   ← Full SPA — all 9 views (Dashboard, DSA,
│   │                               Topic, Revision, Backend, Contests,
│   │                               Analytics, Notes, Achievements, Settings)
│   └── api/[[...path]]/route.js  ← Single catch-all route, 25+ endpoints
├── lib/
│   ├── seed-data.js              ← 17 topics + 170 CF problems
│   ├── quotes.js                 ← 60 daily motivational quotes
│   └── utils.js                  ← cn() helper
├── components/ui/                ← shadcn primitives (button, card, dialog, …)
├── hooks/
├── .env                          ← MONGO_URL, DB_NAME
├── package.json
└── tailwind.config.js
```

---

## 🌐 API Surface

All endpoints under `/api/`:

```
GET    /profile                       PUT    /profile
GET    /quote                         GET    /dashboard
GET    /topics                        GET    /topics/:slug
PATCH  /problems/:id                  PUT    /lectures/:slug
GET    /revisions                     POST   /revisions/:id/complete
GET    /notes                         POST   /notes
PATCH  /notes/:id                     DELETE /notes/:id
GET    /contests                      POST   /contests
PATCH  /contests/:id                  DELETE /contests/:id
GET    /backend                       POST   /backend/study
POST   /backend/lectures              PATCH  /backend/lectures/:id
DELETE /backend/lectures/:id          POST   /backend/projects
PATCH  /backend/projects/:id          DELETE /backend/projects/:id
POST   /backend/apis                  DELETE /backend/apis/:id
GET    /analytics                     GET    /achievements
```

### MongoDB Collections (auto-seeded on first request)
`topics`, `problems`, `lectures`, `activity`, `revisions`, `contests`, `notes`, `profile`, `backend_lectures`, `backend_projects`, `backend_apis`

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- Yarn
- MongoDB running locally on `27017` (or set `MONGO_URL` to your cluster)

### Install & Run

```bash
git clone https://github.com/GodFajan/DSA-TRACKER.git
cd DSA-TRACKER
yarn install
yarn dev
```

Open **http://localhost:3000** — that's it. On first load the app auto-seeds:
- 17 DSA topics in the exact prescribed order
- 170 Codeforces problems (3 Easy / 4 Medium / 3 Hard per topic)
- 6 upcoming AtCoder ABC contests
- Your profile (name: "Fajan" — change it in Settings)

### Environment Variables

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=dsa_tracker
NEXT_PUBLIC_BASE_URL=http://localhost:3000
CORS_ORIGINS=*
```

### Production Build

```bash
yarn build
yarn start
```

---

## 🧭 Product Philosophy

> **Consistency over motivation.**
> **Deep learning over fake progress.**
> **Structured growth over random grinding.**

Motivation is a feeling. Discipline is a system. This app is the system.

Every interaction is designed to:
1. Reduce friction (one click to mark solved, auto-schedule revisions)
2. Reward consistency (streak engine, heatmap, achievements)
3. Surface weakness (analytics radar, weakest topics, mistake journal)
4. Compound learning (spaced repetition at 1/3/7/15 days)

---

## 🗺️ Roadmap

- [ ] Framer Motion page transitions
- [ ] ⌘K command palette + keyboard shortcuts
- [ ] Mobile-first responsive layout
- [ ] Pre-seeded backend learning roadmap (Node.js → Express → DB → Auth → Deployment)
- [ ] Real-time AtCoder contest sync via clist.by API
- [ ] Export progress as JSON/CSV
- [ ] Markdown rendering inside notes
- [ ] Pomodoro timer with auto activity logging

---

## 👤 Author

**Fajan Sohaill** — [@GodFajan](https://github.com/GodFajan)

Built with focus, consistency, and a bias toward shipping.

---

## 📄 License

MIT — do whatever you want with this. If it helps your journey, drop a ⭐ on the repo.
