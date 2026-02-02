# 🔄 SkillSwap - Skill Exchange Platform

<div align="center">

![SkillSwap](https://img.shields.io/badge/SkillSwap-Exchange%20Skills%2C%20Not%20Money-6366f1?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0iTTEyIDJMNCA3djEwbDggNSA4LTVWN2wtOC01eiIvPjwvc3ZnPg==)

**A modern peer-to-peer skill exchange platform where users trade knowledge instead of money.**

Learn guitar from someone who wants to learn coding. Teach photography to someone who can teach you a new language.

[Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [Screenshots](#-screenshots) • [API](#-api-endpoints)

</div>

---

## 🎯 About

SkillSwap connects people who want to teach and learn from each other. Instead of paying for courses or tutors, users exchange skills directly — creating a community-driven learning ecosystem with zero cost.

### The Problem
- Online courses are expensive
- Finding tutors is difficult
- Learning feels isolated

### The Solution
SkillSwap matches users based on complementary skills. If you can teach JavaScript and want to learn Flutter, you'll be matched with someone who teaches Flutter and wants to learn JavaScript. Fair exchange, zero cost.

---

## ✨ Features

### 🏠 Beautiful Landing Page
- Modern marketing page with gradient hero section
- Stats, testimonials, and call-to-action sections
- Responsive design for all devices

### 🎯 Smart Skill Matching
- Intelligent algorithm matches users based on complementary skills
- Browse potential partners with skill compatibility scores
- Send and manage swap requests

### 💬 Real-time Chat
- Instant messaging powered by **Laravel Reverb** (WebSockets)
- Live indicator showing connection status
- Date headers and message timestamps
- Optimistic UI updates for seamless experience

### 📅 Session Scheduling
- Schedule learning sessions directly from chat
- Set date, time, duration, and meeting notes
- Track upcoming, completed, and cancelled sessions

### ⭐ Reviews & Ratings
- Rate partners after completed sessions
- 5-star rating system with written reviews
- Average rating displayed on user profiles

### 👤 User Profiles
- Personalized profile pages with skills showcase
- Teaching and learning skills with proficiency levels
- Session history and review statistics

### 💎 Credit System
- Fair credit-based economy for skill exchanges
- Earn credits by teaching, spend credits to learn
- Credits tracked on dashboard

### 🔔 Notifications
- Real-time notification bell in navigation
- Alerts for new match requests and messages
- Auto-refresh every 30 seconds

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| **Laravel 12** | PHP Framework |
| **MySQL** | Database |
| **Laravel Reverb** | WebSocket Server (Real-time) |
| **Laravel Sanctum** | API Authentication |
| **Inertia.js** | Server-side Routing |

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React.js** | UI Components |
| **Tailwind CSS** | Styling & Design |
| **Laravel Echo** | WebSocket Client |
| **Vite** | Build Tool |

### Architecture
```
├── Laravel 12 (Backend API + Server-side routing)
├── Inertia.js (Bridge between Laravel & React)
├── React.js (Frontend SPA-like experience)
├── Laravel Reverb (WebSocket for real-time features)
└── MySQL (Relational database)
```

---

## 📦 Installation

### Prerequisites
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/Ariqdoangg/skillswap.git
cd skillswap
```

2. **Install PHP dependencies**
```bash
composer install
```

3. **Install Node dependencies**
```bash
npm install
```

4. **Environment setup**
```bash
cp .env.example .env
php artisan key:generate
```

5. **Configure database** in `.env`
```env
DB_DATABASE=skillswap
DB_USERNAME=root
DB_PASSWORD=your_password
```

6. **Run migrations and seed**
```bash
php artisan migrate --seed
```

7. **Create storage link**
```bash
php artisan storage:link
```

8. **Start the application** (3 terminals required)

Terminal 1 - Laravel Server:
```bash
php artisan serve
```

Terminal 2 - Vite Dev Server:
```bash
npm run dev
```

Terminal 3 - WebSocket Server:
```bash
php artisan reverb:start
```

9. **Visit** `http://127.0.0.1:8000`

### Test Accounts
| User | Email | Password |
|------|-------|----------|
| Test User | test@example.com | password |
| Ali Ahmad | ali@example.com | password |

---

## 📸 Screenshots

### Landing Page
> Modern marketing page with gradient design
<!-- Add your screenshot here -->
<!-- ![Landing Page](screenshots/landing.png) -->

### Dashboard
> Personalized dashboard with stats and quick actions
<!-- ![Dashboard](screenshots/dashboard.png) -->

### Real-time Chat
> Instant messaging with WebSocket technology
<!-- ![Chat](screenshots/chat.png) -->

### Skill Matching
> Smart matching algorithm finds compatible partners
<!-- ![Matching](screenshots/matching.png) -->

### Session Management
> Schedule and track learning sessions
<!-- ![Sessions](screenshots/sessions.png) -->

### Reviews & Ratings
> Rate and review your learning experience
<!-- ![Reviews](screenshots/reviews.png) -->

*Replace comments above with actual screenshot images*

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Register new user |
| POST | `/api/login` | Login user |
| POST | `/api/logout` | Logout user |

### Skills
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/skills` | List all skills |
| POST | `/api/skills` | Create skill |
| GET | `/api/skills/{id}` | Get skill details |

### User Skills
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user-skills` | Get user's skills |
| POST | `/api/user-skills` | Add skill to profile |
| DELETE | `/api/user-skills/{id}` | Remove skill |

### Matches
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/matches` | List user's matches |
| GET | `/api/matches/find` | Find compatible matches |
| POST | `/api/matches` | Send match request |
| POST | `/api/matches/{id}/accept` | Accept request |
| POST | `/api/matches/{id}/reject` | Reject request |

### Sessions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/sessions` | List sessions |
| POST | `/api/sessions` | Schedule session |
| POST | `/api/sessions/{id}/complete` | Mark complete |
| POST | `/api/sessions/{id}/cancel` | Cancel session |

### Messages
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/matches/{id}/messages` | Get chat messages |
| POST | `/api/messages` | Send message |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reviews` | List reviews |
| POST | `/api/reviews` | Submit review |

---

## 🗄 Database Schema

```
users
├── id, name, email, password
├── bio, location, credits, rating
└── profile_photo, timestamps

skills
├── id, name, icon, category
└── description, timestamps

user_skills
├── id, user_id, skill_id
├── type (teaching/learning)
└── level, description, timestamps

matches
├── id, requester_id, receiver_id
├── skill_offered, skill_wanted
└── status, message, timestamps

skill_sessions
├── id, match_id, scheduled_at
├── duration, status, notes
└── credits_exchanged, timestamps

messages
├── id, match_id, sender_id
├── content, read_at
└── timestamps

reviews
├── id, session_id, reviewer_id
├── reviewee_id, rating, comment
└── timestamps
```

---

## 🏗 Project Structure

```
skillswap/
├── app/
│   ├── Events/
│   │   └── MessageSent.php          # WebSocket event
│   ├── Http/Controllers/
│   │   ├── MatchController.php      # Skill matching logic
│   │   ├── MessageController.php    # Chat messaging
│   │   ├── SessionController.php    # Session management
│   │   ├── ReviewController.php     # Review system
│   │   ├── SkillController.php      # Browse skills
│   │   ├── UserSkillController.php  # User skill management
│   │   └── ProfileViewController.php
│   └── Models/
│       ├── User.php
│       ├── Skill.php
│       ├── UserSkill.php
│       ├── SkillMatch.php
│       ├── SkillSession.php
│       ├── Message.php
│       └── Review.php
├── resources/js/
│   ├── Pages/
│   │   ├── Welcome.jsx              # Landing page
│   │   ├── Dashboard.jsx            # User dashboard
│   │   ├── MySkills/Index.jsx       # Skill management
│   │   ├── Matches/Index.jsx        # Match requests
│   │   ├── Messages/Index.jsx       # Real-time chat
│   │   ├── Sessions/Index.jsx       # Session tracking
│   │   ├── Reviews/Index.jsx        # Review system
│   │   └── Profile/Show.jsx         # User profiles
│   ├── Components/
│   │   └── NotificationBell.jsx     # Notification system
│   └── Layouts/
│       └── AuthenticatedLayout.jsx  # App layout
└── routes/
    ├── web.php                      # Web routes
    ├── api.php                      # API routes
    └── channels.php                 # WebSocket channels
```

---

## 🚀 Key Technical Highlights

- **Real-time Communication**: Laravel Reverb WebSocket server for instant messaging without page refresh
- **Smart Matching Algorithm**: Automatically finds users with complementary teaching/learning skills
- **SPA-like Experience**: Inertia.js provides seamless page transitions without full reloads
- **Modern UI/UX**: Gradient cards, smooth transitions, and responsive design with Tailwind CSS
- **RESTful API**: 39+ endpoints with proper authentication and validation
- **Credit Economy**: Built-in credit system to ensure fair skill exchanges
- **Optimistic Updates**: Messages appear instantly in UI before server confirmation

---

## 📄 License

This project is open-sourced for educational purposes.

---

## 👨‍💻 Author

**Mohammad Ariq Haikal**
- GitHub: [@Ariqdoangg](https://github.com/Ariqdoangg)
- LinkedIn: [ariqhaikal](https://www.linkedin.com/in/ariqhaikal)
- Email: 4riq.haika1@gmail.com

---

<div align="center">

Built with ❤️ using Laravel, React & Tailwind CSS

⭐ Star this repo if you find it useful!

</div>
