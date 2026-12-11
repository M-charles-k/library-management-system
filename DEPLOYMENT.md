# Deployment Guide

## 1. Deployment Overview

The Library Management System uses the following services:

- Frontend: Vercel
- Backend: Render
- Database: Supabase PostgreSQL

Repositories:
- Frontend: https://github.com/M-charles-k/library-management-system
- Backend: https://github.com/M-charles-k/library-management

## 2. Backend Deployment on Render

The backend is deployed from the backend GitHub repository.

Configuration:
- Root Directory: api
- Node Version: 24.21.0
- Build Command: npm install --include=dev && npx prisma generate && npm run build
- Start Command: npm run start:prod

Environment variables:
- NODE_ENV: production
- NODE_VERSION: 24.21.0
- DATABASE_URL: Supabase PostgreSQL connection string
- JWT_SECRET: Strong private JWT secret

Live backend:
https://library-management-4jfq.onrender.com

## 3. Frontend Deployment on Vercel

The frontend is deployed from the frontend GitHub repository.

Configuration:
- Framework: Vite
- Root Directory: client
- Build Command: npm run build
- Output Directory: dist

Environment variable:
- VITE_API_URL: https://library-management-4jfq.onrender.com

Live frontend:
https://library-management-system-group-42.vercel.app/

## 4. Database Deployment

Supabase provides the PostgreSQL database used by the backend.

The backend connects to the database through the DATABASE_URL environment variable. Prisma manages the database schema and migrations.

Database credentials are kept in environment variables and are not committed to GitHub.

## 5. Deployment Issues and Solutions

### Missing NestJS CLI

The initial Render build could not find the NestJS CLI because development dependencies were not installed.

Solution: Updated the build command to install development dependencies using npm install --include=dev.

### Missing JWT Secret

The backend initially failed to start because JWT_SECRET was missing.

Solution: Generated a strong secret and configured it in the Render environment variables.

### Frontend API Connection

The deployed frontend needed the public backend URL to communicate with the API.

Solution: Configured VITE_API_URL in Vercel with the deployed backend address.

## 6. Production Testing

The deployed application was tested in the browser.

Verified functionality:
- Browsing and viewing books.
- Submitting borrowing requests.
- Viewing borrowing request history.
- Loading available study spaces.
- Creating study-space bookings.
- Handling overlapping booking requests.

## 7. Troubleshooting

- Check Render logs when the backend fails to start.
- Confirm all required backend environment variables are configured.
- Verify that VITE_API_URL points to the correct backend.
- Check Vercel build logs when frontend deployment fails.
- Confirm that the Supabase database is available.
