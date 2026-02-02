<div align="center">

# 🔄 SkillSwap

**Full-Stack Skill Exchange Platform**

<p>
  <img src="https://img.shields.io/badge/Laravel_12-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Inertia.js-9553E9?style=for-the-badge&logo=inertia&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
</p>

A community-driven platform where users exchange skills — teach what you know, learn what you want.  
Smart matching algorithm connects complementary skill sets automatically.

[Getting Started](#-getting-started) · [Features](#-key-features) · [Tech Stack](#%EF%B8%8F-tech-stack) · [Screenshots](#-screenshots)

</div>

---

## 📸 Screenshots

<div align="center">
<table>
  <tr>
    <td align="center" colspan="2"><h3>📊 Dashboard</h3></td>
  </tr>
  <tr>
    <td colspan="2"><img src="screenshots/dashboard.jpeg" width="700" /></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><b>🎯 My Skills</b></td>
    <td align="center"><b>🤝 Matches</b></td>
  </tr>
  <tr>
    <td><img src="screenshots/my_skills.jpeg" width="400" /></td>
    <td><img src="screenshots/matches.jpeg" width="400" /></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><h3>⭐ Reviews</h3></td>
  </tr>
  <tr>
    <td><img src="screenshots/reviews.jpeg" width="700" /></td>
  </tr>
</table>
</div>

---

## 🛠️ Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Frontend** | React 18 + Inertia.js | SPA-like experience without separate API |
| **Backend** | Laravel 12 | Server-side logic, routing, authentication |
| **Styling** | Tailwind CSS + Lucide Icons | Utility-first design with premium icon set |
| **Database** | MySQL | Users, skills, matches, sessions, reviews |
| **Auth** | Laravel Breeze + Sanctum | Authentication scaffolding with token support |
| **Real-time** | Laravel Echo + Pusher | WebSocket-based live chat & notifications |

### Architecture

```
┌─────────────────────────────────────────────────┐
│              Laravel 12 (Monolith)               │
│                                                   │
│  ┌───────────┐   ┌────────────┐   ┌───────────┐ │
│  │   React    │◀─▶│ Inertia.js │◀─▶│   MySQL   │ │
│  │   Pages    │   │  Adapter   │   │           │ │
│  └───────────┘   └────────────┘   └───────────┘ │
│                                                   │
│  Tailwind CSS · Lucide Icons · Laravel Echo       │
└─────────────────────────────────────────────────┘
```

---

## ✨ Key Features

### 📊 Dashboard
- **Stats Overview** — Credits, Teaching, Learning & Pending counts at a glance
- **Quick Actions** — One-click access to Manage Skills, Find Partners & View Matches
- **Skills Overview** — See what you teach & what you want to learn
- **Rating System** — Track your reputation based on session reviews

### 🎯 Skill Management
- **Teach & Learn** — Add skills you can teach and skills you want to learn
- **Skill Levels** — Tag proficiency level (Beginner / Intermediate / Advanced)
- **Skill Categories** — Browse from seeded skill database with 50+ skills
- **CRUD Operations** — Add, edit, and remove skills with instant UI feedback

### 🤝 Smart Matching
- **Auto-Match Algorithm** — Finds users with complementary skill sets
- **Request System** — Send/receive skill exchange requests
- **Status Tracking** — Pending, Accepted, Rejected states with live badges
- **Chat Integration** — Direct messaging with matched partners via WebSocket

### 📅 Session Scheduling
- **Book Sessions** — Schedule learning sessions with matched partners
- **Session Tracking** — Monitor upcoming, completed, and cancelled sessions
- **Calendar View** — Visual overview of all skill exchange sessions

### ⭐ Reviews & Ratings
- **Two-Way Reviews** — Both parties rate each other after sessions
- **Review Stats** — Average rating, reviews received/given, 5-star count
- **Reputation System** — Build credibility through consistent quality exchanges

---

## 🚀 Getting Started

### Prerequisites

- PHP 8.2+ & Composer
- Node.js 18+ & NPM
- MySQL Server

### 1. Clone the repo

```bash
git clone https://github.com/Ariqdoangg/SkillSwap.git
cd SkillSwap
```

### 2. Install dependencies

```bash
composer install
npm install
```

### 3. Environment setup

```bash
cp .env.example .env
php artisan key:generate
```

Configure `.env` with your MySQL credentials:

```env
DB_DATABASE=skillswap
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Database setup

```bash
php artisan migrate --seed
```

### 5. Run the app

Open **2 terminals**:

**Terminal 1 — Backend:**
```bash
php artisan serve
```

**Terminal 2 — Frontend:**
```bash
npm run dev
```

Open `http://localhost:8000` — Login: `test@example.com` / `password`

---

## 📁 Project Structure

```
SkillSwap/
├── app/
│   ├── Http/Controllers/       # Dashboard, Skill, Match, Session, Review
│   └── Models/                 # User, Skill, UserSkill, SkillMatch, Review
├── database/
│   ├── migrations/             # Schema definitions
│   └── seeders/                # SkillSeeder (50+ skills)
├── resources/
│   └── js/
│       ├── Pages/              # Inertia React pages
│       │   ├── Dashboard.jsx
│       │   ├── Skills/
│       │   ├── Matches/
│       │   ├── Sessions/
│       │   └── Reviews/
│       ├── Components/         # Reusable UI components
│       └── Layouts/            # App layout with glassmorphism navbar
├── routes/
│   └── web.php                 # All routes (Inertia)
├── tailwind.config.js          # Design system (Inter, custom colors)
└── vite.config.js
```

---

## 👨‍💻 Author

**Ariq Haikal** — Final-year Software Engineering Student @ UPSI

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/ariqhaikal)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Ariqdoangg)

---

<div align="center">
  <sub>Built with ❤️ to connect learners & teachers</sub>
</div>




