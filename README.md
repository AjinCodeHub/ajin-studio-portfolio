# AJIN A J — Developer Portfolio

A full-stack developer portfolio built with **Python (Django + Django REST Framework)** and **React (Vite)**, featuring an animated Slush-inspired sticker-book UI and a built-in no-code Admin Studio for instant live content updates.

## Features

- **Animated Hero & Role Typewriter**: Cycling role titles, floating interactive stickers, Electric Blue tubular ribbons, and an opening splash reveal.
- **No-Code Admin Studio (`/admin`)**: Edit profile details, hero quick-details card, internships/experience, skills, projects, contact inbox, and upload a new Resume PDF (with 5 MB limit and original filename preservation). Changes sync immediately to the live portfolio.
- **Sections**: Header with announcement marquee, Hero, About + Resume download card, Experience & Internships, Filterable Skills, Projects (with Flagship view, "View More" toggle, and full detail modal), Contact Form (`To` / `From` with SQLite persistence), and Footer.

## Tech Stack

- **Backend**: Python 3.12, Django, Django REST Framework, django-cors-headers, SQLite, ReportLab
- **Frontend**: React 18, Vite, Lucide Icons, Custom CSS

## Project Structure

```text
portfolio/
├── backend/          # Django + DRF API, SQLite models, resume download/upload
├── frontend/         # React + Vite UI and No-Code Admin Studio
├── .gitignore
└── README.md
```

## Local Setup

### 1. Backend (Django + DRF)

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install django djangorestframework django-cors-headers reportlab
python manage.py migrate
```

Set your admin passcode via environment variable before running the server:

```bash
export PORTFOLIO_ADMIN_PASSCODE="your-secret-passcode"
python manage.py runserver
```

### 2. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` for the live portfolio, or `http://localhost:5173/admin` for the Admin Studio.

## Deploy Frontend-Only (Free Forever on Vercel / Netlify)

1. Push this repository to GitHub.
2. Import the repo in **Vercel** and set **Root Directory** to `frontend`.
3. Build command: `npm run build` · Output directory: `dist`.
4. *(Optional)* To receive contact form emails without running the Python backend, create a free endpoint on Formspree and set `VITE_CONTACT_ENDPOINT` in Vercel Environment Variables. Otherwise, the form automatically opens the visitor's email client pre-filled to your email.

## API Endpoints

- `GET /api/profile/` — Profile, bio, hero roles, availability, and social links
- `GET /api/experience/` — Internship and work experience entries
- `GET /api/skills/` — Categorized technical skills
- `GET /api/projects/` — Featured and additional projects
- `POST /api/contact/` — Submit and store a contact inquiry
- `GET /api/resume/download/` — Download the active resume PDF
- `POST /api/admin/login/` — Authenticate Admin Studio session
- `GET | PUT /api/admin/content/` — Read or publish portfolio content updates
- `POST /api/admin/resume/` — Upload a new resume PDF (max 5 MB)

