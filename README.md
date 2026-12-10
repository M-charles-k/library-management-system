
# Chapter & Co. — Library Catalog

A responsive library catalog application that allows users to explore books, search by title or author, filter by genre, and view individual book details.

## Features

- Browse books from the library collection.
- Search books by title or author with debounced input.
- Filter books by genre.
- Sort books by title or author.
- View detailed information about individual books.
- Responsive layout for desktop, tablet, and mobile.
- Loading skeletons and error and empty states.
- Book covers using ISBN information where available.

## Technology Stack

### Frontend
- React
- Vite
- React Router
- Lucide React
- CSS

### Backend
- NestJS
- Prisma
- PostgreSQL

## Project Structure

```text
library-management-system/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Requirements

- Node.js
- npm
- A running instance of the Library Management API.

## Installation

Clone the repository:

```bash
git clone https://github.com/M-charles-k/library-management-system.git
cd library-management-system
```

Navigate to the frontend:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:3000
```

This should point to the running backend API.

## Running the Application

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

Make sure the backend API is running separately.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality |

## Backend API Integration

The frontend communicates with the Library Management API.

Main endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/books` | Retrieve books |
| GET | `/books/:id` | Retrieve one book |
| GET | `/genres` | Retrieve available genres |

The books endpoint supports genre filtering, searching, and pagination.

## Author

Developed as a PLP Academy Software Engineering project.
