# 🎓 CampusJob – Student Campus Job Board

A full-stack web application that connects students with part-time jobs, internships, tutoring gigs, and campus opportunities.

---

## 📁 Project Structure

```
campus-job/
├── backend/
│   ├── server.js               ← Express app entry point
│   ├── middleware/
│   │   └── auth.js             ← JWT authentication middleware
│   ├── models/
│   │   ├── User.js             ← User schema (students & admins)
│   │   ├── Job.js              ← Job listing schema
│   │   └── Application.js      ← Student application schema
│   └── routes/
│       ├── auth.js             ← POST /api/auth/register & /login
│       ├── jobs.js             ← CRUD /api/jobs
│       ├── applications.js     ← POST /api/applications
│       └── admin.js            ← GET /api/admin/stats & applications
│
├── frontend/
│   ├── css/
│   │   └── style.css           ← All styles (responsive)
│   ├── js/
│   │   └── app.js              ← Shared utilities (API, auth, nav, footer)
│   └── pages/
│       ├── index.html          ← Home page with hero + featured jobs
│       ├── jobs.html           ← Browse jobs with filters
│       ├── job-detail.html     ← Full job view + apply modal
│       ├── post-job.html       ← Post a job form (admin only)
│       ├── login.html          ← Login page
│       ├── register.html       ← Register page
│       └── admin.html          ← Admin dashboard (stats, CRUD, apps)
│
├── seed/
│   └── seed.js                 ← Populates DB with sample data
│
├── .env.example                ← Copy to .env and fill in values
├── .gitignore
├── package.json
└── README.md
```

---

## ⚡ Quick Setup (5 steps)

### 1. Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on port 27017)

### 2. Install dependencies
```bash
cd campus-job
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Open `.env` and set your values (defaults work for local development):
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/campusjob
JWT_SECRET=campusjob_super_secret_key_change_me
```

### 4. Seed the database with sample data
```bash
npm run seed
```
This creates:
- ✅ **Admin account**: `admin@campusjob.com` / `admin123`
- ✅ **Student account**: `alice@student.edu` / `student123`
- ✅ **10 sample job listings** across all categories

### 5. Start the server
```bash
npm start
```
Or with auto-reload during development:
```bash
npm run dev
```

Open your browser at: **http://localhost:3000/pages/index.html**

---

## 🔑 Demo Credentials

| Role    | Email                  | Password   |
|---------|------------------------|------------|
| Admin   | admin@campusjob.com    | admin123   |
| Student | alice@student.edu      | student123 |

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| POST   | /api/auth/register    | Create new account  |
| POST   | /api/auth/login       | Login & get token   |

### Jobs (public read, admin write)
| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| GET    | /api/jobs             | List all jobs       |
| GET    | /api/jobs?keyword=x   | Filter/search jobs  |
| GET    | /api/jobs/:id         | Get single job      |
| POST   | /api/jobs             | Create job (admin)  |
| PUT    | /api/jobs/:id         | Update job (admin)  |
| DELETE | /api/jobs/:id         | Delete job (admin)  |

### Applications
| Method | Endpoint                  | Description             |
|--------|---------------------------|-------------------------|
| POST   | /api/applications         | Submit an application   |
| GET    | /api/applications         | List all applications   |

### Admin
| Method | Endpoint                  | Description             |
|--------|---------------------------|-------------------------|
| GET    | /api/admin/stats          | Dashboard stats         |
| GET    | /api/admin/applications   | All applications        |

---

## 🎨 Features

- **Home page** – Hero section, featured jobs, categories, CTA
- **Browse Jobs** – Live search + category / type / location filters
- **Job Detail** – Full info + apply modal
- **Post a Job** – Admin-only form to create listings
- **Login / Register** – JWT-based auth for students and admins
- **Admin Dashboard** – Stats, manage jobs (add/edit/delete), view applications
- **Responsive** – Works on desktop, tablet, and mobile

---

## 🛠️ Tech Stack

| Layer    | Technology           |
|----------|----------------------|
| Frontend | HTML, CSS, Vanilla JS|
| Backend  | Node.js + Express    |
| Database | MongoDB + Mongoose   |
| Auth     | JWT + bcryptjs       |

---

## 📝 Adding New Features (Student-Friendly Tips)

- **Add a new category**: Edit the `<select>` in `post-job.html` + `admin.html`, and add an icon in `CATEGORY_ICONS` in `app.js`.
- **Change colors**: Edit CSS variables at the top of `style.css`.
- **Add a new API route**: Create a new file in `backend/routes/`, then register it in `backend/server.js`.
- **Add a new page**: Create an HTML file in `frontend/pages/` and link it in the nav inside `app.js`.
