🌐 SkillSwap
Exchange Skills. Grow Together.

🚀 A community-powered platform where people teach what they know and learn what they want — matched intelligently with a smart pairing algorithm.

https://img.shields.io/badge/Laravel_12-FF2D20?style=for-the-badge&logo=laravel&logoColor=white
https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black
https://img.shields.io/badge/Inertia.js-9553E9?style=for-the-badge&logo=inertia&logoColor=white
https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white


✨ Why SkillSwap?
SkillSwap transforms learning into a two-way exchange — not a transaction.
Instead of paying for lessons, users teach something they know and learn something they want.
Think:

“I teach you Photoshop. You teach me Guitar.” 🎸✨

The platform handles everything:
🔍 Matching · 💬 Chat · 🤝 Requests · 📅 Scheduling · ⭐ Reviews

🎥 Screenshots (Showcase Ready)

All images below auto-scale beautifully in GitHub.


📊 Dashboard
screenshots/dashboard.jpeg

🎯 My Skills | 🤝 Matches
screenshots/my_skills.jpegscreenshots/matches.jpeg

⭐ Reviews
screenshots/reviews.jpeg


🧠 Core Features
🎯 Skill Management

Add skills to Teach or Learn
Use predefined skill categories (50+ seeded)
Assign proficiency levels
Smooth CRUD with Inertia + React


🤝 Smart Matching

Automatic complementary skill matching
Real-time request updates
Accept / Decline / Pending tracking
Instant chat launching upon matching


💬 Real-Time Messaging

Powered by Laravel Echo + Pusher
Typing indicators
Instant notifications


📅 Session Scheduling

Book & manage learning sessions
Upcoming / Completed / Cancelled tracker
Calendar view


⭐ Review System

After-session 5-star reviews
Reputation metrics
Rating breakdown & history


🏗️ Tech Stack Overview








































LayerTechnologyPurposeFrontendReact + Inertia.jsSPA experience without separate APIBackendLaravel 12Logic, routes, auth, modelsStylingTailwind + LucideClean, modern UIRealtimeLaravel Echo + PusherChat & notificationsDatabaseMySQLCore relational dataAuthLaravel Breeze + SanctumSecure login & token support

🔧 Architecture
┌──────────────────────────────────────────────┐
│                Laravel 12                    │
│          (Full Monolithic Backend)            │
│                                              │
│   React (Inertia)  ←→  Controllers  ←→ MySQL  │
│                                              │
│     Tailwind · Lucide · Echo · Pusher         │
└──────────────────────────────────────────────┘


⚡ Getting Started
1️⃣ Clone
Shellgit clone https://github.com/Ariqdoangg/SkillSwap.gitcd SkillSwapShow more lines
2️⃣ Install
Shellcomposer installnpm installShow more lines
3️⃣ Environment
Shellcp .env.example .envphp artisan key:generateShow more lines
Configure MySQL:
Plain Textenv isn’t fully supported. Syntax highlighting is based on Plain Text.DB_DATABASE=skillswapDB_USERNAME=rootDB_PASSWORD=Show more lines
4️⃣ Database
Shellphp artisan migrate --seedShow more lines
5️⃣ Run App
Backend
Shellphp artisan serve``Show more lines
Frontend
Shellnpm run devShow more lines
Login using:
Email: test@example.com  
Password: password


🗂️ Project Structure
SkillSwap/
├── app/
│   ├── Http/Controllers/
│   └── Models/
├── database/
│   ├── migrations/
│   └── seeders/           # 50+ predefined skills
├── resources/js/
│   ├── Pages/
│   ├── Components/
│   └── Layouts/
├── routes/web.php
└── tailwind.config.js


👨‍💻 Author
Ariq Haikal
Final-year Software Engineering Student @ UPSI
https://linkedin.com/in/ariqhaikal • https://github.com/Ariqdoangg


❤️ Built to make learning collaborative, social, and rewarding.
