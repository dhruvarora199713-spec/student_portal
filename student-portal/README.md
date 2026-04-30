# 🎓 AcadPortal — Student Academic Portal

A full-stack student academic management portal built with **Node.js, Express, MongoDB, EJS, and Passport.js**.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | Passport.js (passport-local) |
| Sessions | express-session + connect-mongo |
| Views | EJS (Embedded JavaScript Templates) |
| Styling | Custom CSS (Dark Glassmorphism UI) |
| Fonts | Google Fonts (Syne + DM Sans) |

---

## 📁 Folder Structure

```
student-portal/
├── app.js                  # Entry point
├── .env                    # Environment variables
├── package.json
├── config/
│   ├── passport.js         # Passport local strategy
│   └── auth.js             # Auth middleware
├── models/
│   ├── User.js             # User schema
│   ├── Subject.js          # Subject schema
│   ├── Teacher.js          # Teacher schema
│   ├── Attendance.js       # Attendance schema (auto-calculates %)
│   └── Leave.js            # Leave schema
├── routes/
│   ├── auth.js             # /login, /register, /logout
│   ├── dashboard.js        # /dashboard
│   ├── subjects.js         # /subjects
│   ├── attendance.js       # /attendance
│   ├── teachers.js         # /teachers
│   └── leave.js            # /leave
├── views/
│   ├── partials/
│   │   ├── header.ejs      # HTML head + opening body
│   │   ├── footer.ejs      # JS + closing body
│   │   ├── sidebar.ejs     # Navigation sidebar
│   │   └── flash.ejs       # Flash messages
│   └── pages/
│       ├── login.ejs
│       ├── register.ejs
│       ├── dashboard.ejs
│       ├── subjects.ejs
│       ├── attendance.ejs
│       ├── teachers.ejs
│       └── leave.ejs
└── public/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

---

## ⚙️ Setup Instructions

### 1. Prerequisites
- Node.js (v16+)
- MongoDB running locally (`mongodb://localhost:27017`) **or** MongoDB Atlas URI

### 2. Install Dependencies
```bash
cd student-portal
npm install
```

### 3. Configure Environment
Edit `.env`:
```
MONGO_URI=mongodb://localhost:27017/student_portal
SESSION_SECRET=your_secret_here
PORT=3000
```

### 4. Run the App
```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

### 5. Open in Browser
```
http://localhost:3000
```

---

## 🔐 Authentication Flow

1. **Register** at `/register` — provide name, roll number, gender, year, password
2. **Login** at `/login` — enter roll number + password
3. Session is persisted in MongoDB via `connect-mongo`
4. Protected routes redirect to `/login` if not authenticated
5. **Logout** at `/logout` clears session

---

## 📦 Features

### Dashboard
- Welcome card with student info (name, roll number, year, gender)
- Stat cards: total subjects, average attendance, pending/approved leaves
- Recent attendance preview with progress bars
- Recent leave history

### Subjects
- Add/remove subjects (name, code, teacher, credits)
- Tabular view with badges

### Attendance
- Add attendance records (subject, total/attended classes)
- Auto-calculates percentage on save
- Color-coded badges: ✅ Safe (≥75%), ⚠️ At Risk (60-74%), 🚨 Low (<60%)
- Progress bar per row

### Teachers
- Faculty directory in card layout
- Fields: name, subject, email, department, cabin

### Leave Requests
- Apply for leave (type, from/to date, reason)
- View history with status: ⏳ Pending, ✅ Approved, ❌ Rejected
- Cancel pending requests only

---

## 🎨 UI Design

- **Dark Glassmorphism** — translucent cards with blur effects
- **Responsive Sidebar** — collapsible on mobile with hamburger menu
- **Typography** — Syne (headings) + DM Sans (body) from Google Fonts
- **Color System** — CSS variables for consistent theming
- **Animations** — smooth hover effects, flash message slide-ins, progress bar fills

---

## 🔒 Security Features

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- Session stored server-side in MongoDB
- All data queries scoped to `req.user._id` — users only see their own data
- CSRF-safe: form-based POST only, no external token exposure
