# Chapter & Co. — Library Management System

A responsive Library Management System that helps library users discover books, submit borrowing requests, track their borrowing history, and reserve study spaces.

The application provides a book catalogue for patrons and backend functionality for managing borrowing requests and study-space bookings.

## Live Application

- **Frontend:** https://library-management-system-group-42.vercel.app/
- **Backend API:** https://library-management-4jfq.onrender.com

## Features

### Book Catalogue
- Browse the available library collection.
- Search books by title or author.
- Filter books by genre.
- Sort books by title or author.
- View individual book details.
- Responsive interface with loading, error, and empty states.

### User Accounts
- User registration and login.
- JWT-based authentication.
- Role-based access for patrons and librarians.

### Borrowing Management
- Submit borrowing requests.
- View personal borrowing request history.
- Track request statuses.
- Support librarian approval and rejection.
- Record returned books and calculate overdue fines.

### Study-Space Booking
- View available study spaces.
- Submit study-space bookings.
- Validate booking dates and times.
- Prevent overlapping bookings for the same space.
- Handle cancelled bookings.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Routing | React Router |
| Icons | Lucide React |
| Styling | CSS |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL, Supabase |
| ORM | Prisma |
| Authentication | JWT, Passport |
| Validation | class-validator |
| Testing | Jest, Supertest |

## Project Repositories

The frontend and backend are maintained in separate GitHub repositories.

- **Frontend:** https://github.com/M-charles-k/library-management-system
- **Backend:** https://github.com/M-charles-k/library-management

## Project Structure

Frontend repository:

    library-management-system/
    ├── client/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── pages/
    │   │   ├── services/
    │   │   ├── App.jsx
    │   │   └── main.jsx
    │   ├── .env.example
    │   └── package.json
    ├── README.md
    ├── DEPLOYMENT.md
    └── CONTRIBUTIONS.md

The backend repository contains the NestJS application, Prisma schema and migrations, API tests, and configuration.

## Getting Started

### Requirements

- Node.js 24 or a compatible supported version.
- npm.
- PostgreSQL database.
- Git.

### 1. Clone the frontend

    git clone https://github.com/M-charles-k/library-management-system.git
    cd library-management-system/client
    npm install

### 2. Configure the frontend

Create a `.env` file in the `client` directory:

    VITE_API_URL=http://localhost:3000

The variable should point to the address where the backend API is running.

### 3. Start the frontend

    npm run dev

Open the local address displayed in the terminal, usually:

    http://localhost:5173

### 4. Set up the backend

In another terminal, clone the backend repository:

    git clone https://github.com/M-charles-k/library-management.git
    cd library-management/api
    npm install

Create a `.env` file using `.env.example` as a reference. Configure:

- `DATABASE_URL` — PostgreSQL connection string.
- `JWT_SECRET` — a strong private secret for authentication.

Generate the Prisma client and apply the database migrations using the project's configured Prisma setup. Then start the backend:

    npx prisma generate
    npx prisma migrate deploy
    npm run start:dev

The backend runs on port 3000 by default.

Keep actual environment files and secrets private. Never commit `.env` files.

## Available Frontend Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check code quality |

## Backend Testing

Run backend commands from the backend `api` directory.

- `npm test -- --runInBand` — run unit tests.
- `npm run test:e2e` — run end-to-end tests.
- `npm run lint` — check code quality.
- `npm run build` — build the backend.

The verified test results at submission preparation were:

- 4 unit test suites passed.
- 15 unit tests passed.
- 1 end-to-end test passed.

The unit tests include coverage of borrowing and booking service logic. The end-to-end test currently checks the application root endpoint.

## Screenshots

### Book Catalogue

![Library book catalogue](docs/screenshots/catalogue.png)

![Additional catalogue view](docs/screenshots/catalogue2.png)

### Book Details

![Book details page](docs/screenshots/book-details.png)

### My Borrowing

![My borrowing page](docs/screenshots/my-borrowing.png)

### Study-Space Booking

![Study-space booking page](docs/screenshots/space-booking.png)

## Deployment

The frontend is hosted on Vercel, the backend on Render, and the PostgreSQL database on Supabase.

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment configuration, environment variables, and issues resolved.

## Sustainable Development Goal

This project supports **UN Sustainable Development Goal 4: Quality Education**.

By making library resources easier to discover, supporting borrowing management, and enabling study-space reservations, the system contributes to improved access to educational resources and learning facilities.

## Contributions

This is an individual PLP Academy Software Engineering capstone project.

See [CONTRIBUTIONS.md](CONTRIBUTIONS.md) for the development contribution record.
