# CSIT Department — Amrit Science Campus

Official website and academic portal for the B.Sc. CSIT Department at Amrit Science Campus (ASCOL), Tribhuvan University.

The repository contains:

- `client/` — React + Vite frontend (deployed to GitHub Pages)
- `server/` — Express + MongoDB API (optional backend)
- `Marks-Predictor/` — training data and model specification for the marks predictor

## Live site

GitHub Pages hosts the static frontend only. Because Pages cannot run the Node/MongoDB server, production builds without a configured API automatically run with an in-browser demo backend:

- Demo accounts (password `demo1234` for all):
  - Student: `student@ascol.edu`
  - Teacher: `teacher@ascol.edu`
  - Admin: `admin@ascol.edu`
- Demo data lives in the visitor's browser (`localStorage`) and can be reset from the login page.
- All portal features work in demo mode: authentication, notices, assignments, submissions, grading, attendance, marks predictor, and plagiarism checker.

To connect a real backend instead, build with `VITE_API_BASE_URL`:

```bash
cd client
VITE_API_BASE_URL=https://your-api.example.com npm run build
```

## Local development

```bash
# Frontend (development mode talks to http://localhost:5002)
cd client
npm install
npm run dev

# Optional backend
cd server
npm install
npm run dev
```

## Building

```bash
cd client
npm run build
```

The production build is written to `client/dist/` and uses relative asset paths so it works under the GitHub Pages project path `/CSIT-Department/`.
