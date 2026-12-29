<<<<<<< HEAD
# Indeed Clone - Full-Stack Modern Job Platform

A 100% professional, responsive, and feature-rich **Indeed Clone** web application built with **React**, **Express.js RESTful API**, and **MongoDB**.

---

## 📁 Project Structure

```
indeed.clone(2)/
├── frontend/               # React 18 + Vite + Tailwind CSS Frontend Application
│   ├── public/             # Static public assets
│   ├── src/
│   │   ├── components/     # Navbar, JobCard, JobDetailPane, ApplyModal, FilterBar, Hero
│   │   ├── context/        # AuthContext for state & demo accounts
│   │   ├── pages/          # HomePage, PostJob, Dashboard, ResumeBuilder, Compare, InterviewPrep
│   │   ├── services/       # Axios API client
│   │   ├── utils/          # AI Job Fit & Skill match utility
│   │   ├── App.jsx         # App Routing & Toast configuration
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                # Express.js REST API & MongoDB Database
│   ├── config/             # Database connection & memory-server fallback
│   ├── controllers/        # Auth, Job, Application, Company, Salary controllers
│   ├── middleware/         # JWT Auth, Role checking, Multer file upload
│   ├── models/             # Mongoose schemas (User, Job, Application, Company, Review, SavedJob)
│   ├── routes/             # RESTful API route definitions
│   ├── seed.js             # Automated database seeder
│   ├── seedData.js         # Realistic jobs, companies, and reviews dataset
│   ├── server.js           # Express server entry point
│   ├── .env                # Environment variables
│   └── package.json
│
├── README.md
├── test-api.js             # Automated API testing suite
└── package.json            # Root scripts to run both frontend and backend
```

---

## 🌟 Key Features

### 🔍 1. Advanced Job Search & Browsing
* **Dual Search Engine**: Search by **What** (job title, skill, keywords, company) and **Where** (city, state, zip or 'Remote').
* **Signature Indeed 2-Column Split View**:
  * **Left Pane**: Scrollable job listings with AI Match Score pills, salary badges, "Easily Apply", "Urgently Hiring", and "Responsive Employer" status pills, posted dates, and bookmarking.
  * **Right Pane**: Sticky detailed job preview with one-click apply, AI skill gap breakdown, full descriptions, qualification checklists, compensation breakdowns, and company overview.
* **Deep Filtering & Sorting**:
  * Date Posted (24h, 3 days, 7 days, 14 days)
  * Remote / Hybrid / On-site location types
  * Job Type (Full-time, Part-time, Contract, Internship)
  * Experience Level (Entry Level, Mid Level, Senior Level, Lead / Principal)
  * Minimum Pay / Salary range filter
  * Sort by date, relevance, salary, or company rating.

### 🤖 2. AI Job Fit Match Score & Skill Gap Analysis
* Real-time match score based on your profile skills vs job requirements (e.g. `92% Fit Match`).
* Breakdown of **Matched Skills** and **Recommended Skills to Acquire**.

### 📄 3. Interactive ATS Resume Builder (`/resume-builder`)
* Multi-section builder with live ATS preview, export/print as PDF, and 1-click sync to Indeed profile.

### ⚖️ 4. Company Comparison Engine (`/companies/compare`)
* Side-by-side comparison of ratings, work-life balance, compensation, culture, CEO approval, and perks.

### 💰 5. Salary Guide & Percentile Calculator (`/salaries`)
* Role compensation benchmarks with interactive calculator for **25th percentile**, **Median**, **75th**, and **90th percentile**.

### 🎯 6. Interview Preparation Hub (`/interview-prep`)
* Curated interview questions across Frontend, Backend, System Design, and Behavioral (STAR method).

### 🏢 7. Employer Suite & Candidate Pipeline
* **Post a Job Wizard (`/employer/post-job`)**: Multi-step wizard with salary ranges, perks, and screening questions.
* **Employer Dashboard (`/employer/dashboard`)**: Manage job listings and review candidates (*Applied ➔ Reviewing ➔ Interviewing ➔ Hired ➔ Rejected*).

---

## 🚀 Demo Accounts

| Role | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Job Seeker** | `seeker@example.com` | `password123` | Alex Rivera (Senior Full Stack Dev) |
| **Employer (Stripe)** | `recruiter@stripe.com` | `password123` | Sarah Jenkins (Lead Tech Recruiter) |
| **Employer (Google)** | `recruiter@google.com` | `password123` | David Chen (Senior Recruiter) |

---

## 💻 How to Run

### Start both Backend and Frontend concurrently:
```bash
npm run dev
```

### Or run individually:
```bash
# Start Backend API (Port 5000)
npm run backend

# Start Frontend (Port 3000)
npm run frontend
```

- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000) (Health check: `http://localhost:5000/api/health`)
=======
# Full-Stack-Job-Portal-for-India--indeed-Clone
A professional Indeed.com clone built with modern web technologies
>>>>>>> 2dcbb0fd11ee9c0ec624f6db5666857aed7a185a
