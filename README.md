# Job Board Website

A full-stack job board website built with React, Node.js, Express, and MongoDB.

## Features
- **Candidate Portal**: Browse jobs, search/filter, apply with resume upload, and track application status.
- **Employer Portal**: Post jobs, manage listings, and review applications (update status).
- **Authentication**: JWT-based auth with role-based access control.
- **Email Notifications**: Automated emails on application submission and status updates (using Ethereal email for dev).

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Local Setup

### 1. Database Setup
Make sure you have MongoDB running locally on `mongodb://localhost:27017` or have a MongoDB Atlas connection string ready.

### 2. Environment Variables
Copy `.env.example` to `server/.env` and update the values if necessary.
```bash
cp .env.example server/.env
```

### 3. Start the Backend Server
```bash
cd server
npm install
npm run dev
```
The server will start on `http://localhost:5000`.

### 4. Start the Frontend Website
In a new terminal window:
```bash
cd client
npm install
npm run dev
```
The frontend will start on `http://localhost:5173`.

## Deployment Instructions

Since this is a full-stack website, you need to deploy the frontend and backend separately.

### Deploying the Backend (e.g., Render, Railway, Heroku)
1. Push your code to a GitLab repository.
2. Connect your repo to Render/Railway.
3. Set the root directory to `server`.
4. Add the environment variables from your `.env` file (ensure `MONGODB_URI` points to a live MongoDB Atlas cluster, and `NODE_ENV=production`).
5. Set the build command to `npm install` and start command to `node server.js`.

### Deploying the Frontend (e.g., Vercel, Netlify)
1. Connect your GitLab repository to Vercel/Netlify.
2. Set the root directory to `client`.
3. Set the build command to `npm run build` and publish directory to `dist`.
4. **Important**: You need to update the API base URL. In `client/src/services/api.js`, change the `baseURL` from `'/api'` to your deployed backend URL (e.g., `https://your-backend.onrender.com/api`). Or use Vite environment variables (`import.meta.env.VITE_API_URL`).

## Version Control (GitLab)
To push this code to GitLab:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://gitlab.com/yourusername/job-board.git
git push -u origin main
```
