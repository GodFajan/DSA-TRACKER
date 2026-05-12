# DSA OS (DSA + Backend Progress Tracker)

A comprehensive, gamified platform designed to track and optimize your daily preparation for Data Structures & Algorithms, Competitive Programming, and Backend Development.

## Features

- **Multi-User Authentication**: Secure user login and registration system with isolated progress tracking per user.
- **DSA Topic Tracker**: Structured roadmap of 17 core DSA topics (Arrays, DP, Graphs, etc.) with dedicated lecture and problem tracking.
- **Daily Constraints System**: Imposes strict limits (e.g., maximum 2 lectures per day) to prevent tutorial hell and enforce active problem solving.
- **AtCoder ABC Arena**: Automatically seeds and tracks upcoming AtCoder Beginner Contests to build competitive programming consistency.
- **Master Key Revision Sheet**: The ultimate final boss. Unlocks a curated list of 100 mixed-difficulty problems only after 100% completion of all topic lectures and lecture problems.
- **Backend Tracker**: Track system design and backend architecture lectures alongside standard DSA.
- **Gamified Achievements & Heatmaps**: Visualize your consistency through GitHub-style activity heatmaps, daily streaks, and unlockable achievement badges.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Lucide Icons (Glassmorphism & Dark Mode)
- **Database**: MongoDB (Native Driver)
- **Auth**: Cookie-based session management with encrypted passwords

## Getting Started

1. Clone the repository
2. Install dependencies using `npm install`
3. Create a `.env` file with your `MONGO_URL` and `DB_NAME`
4. Run the development server: `npm run dev:no-reload`
5. Open `http://localhost:3000` to start compounding daily!
