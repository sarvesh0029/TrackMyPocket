# TrackMyPocket 💸

A student-friendly finance tracking system to manage pocket money, expenses, and savings with modern analytics.

## Features 🚀

- **User Auth**: Secure registration and login (JWT).
- **Dashboard**: Quick overview of balance, income, and expenses.
- **Income & Expense tracking**: CRUD operations for financial records.
- **History**: Searchable and filterable transaction list.
- **Reports**: Visual charts for spending distribution and trends (Chart.js).
- **Dark Mode**: Premium student-focused interface with theme toggle.
- **Resonsive Design**: Works great on mobile and desktop.
- **CSV Export**: Easily export your data for report submission.

## Firebase Setup 🛠️

This project now uses **Firebase Authentication**.

### 1. Frontend Config
1. Go to [Firebase Console](https://console.firebase.google.com/), create a project, and add a web app.
2. Replace credentials in `frontend/src/firebase.js`.
3. Enable **Email/Password** sign-in method in the Firebase Auth console.

### 2. Backend Config
1. Download your **Firebase Service Account** JSON from Project Settings > Service Accounts.
2. Rename it or set `GOOGLE_APPLICATION_CREDENTIALS` logic in `backend/src/middleware/auth.js`.
3. Ensure the environment is correctly pointed to your credentials.

## Quick Start 🏁

### 1. Prerequisites
- [Bun](https://bun.sh/) (Recommended) or Node.js.
- [PostgreSQL](https://www.postgresql.org/) database.

### 2. Database Setup
Execute the SQL commands in `backend/database.sql` on your PostgreSQL instance.

### 3. Backend Setup
1. `cd backend`
2. `bun install`
3. Create a `.env` file based on the provided template:
   ```env
   PORT=5000
   DB_USER=your_user
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_NAME=trackmypocket
   JWT_SECRET=your_jwt_secret
   ```
4. `bun run src/index.js`

### 4. Frontend Setup
1. `cd frontend`
2. `bun install`
3. `bun run dev`

### 5. Open in Browser
Visit `http://localhost:5173` to access the application.

## Deployment 🌐
- **Backend**: Deploy on Render, Heroku, or railway.app.
- **Frontend**: Deploy on Vercel or Netlify.
- **DB**: Use a managed Postgres service like Supabase or Neon.
