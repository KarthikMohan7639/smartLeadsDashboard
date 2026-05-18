# Lead Management Dashboard

A professional Full-Stack Lead Management Dashboard built using the MERN stack with Clean Architecture.

## Features
- **Frontend**: React, TypeScript, TailwindCSS
- **Backend**: Node.js, Express, TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT-based auth with bcrypt
- **Role-Based Access Control**: Admin vs. Sales User roles
- **Leads Module (CRUD)**: Name, Email, Status (New, Contacted, Qualified, Lost), Source (Website, Instagram, Referral)
- **Pagination & Search**: Backend pagination (skip/limit) and debounced frontend search (Name/Email)
- **Export Utility**: Export leads to CSV format
- **Dockerized**: Multi-container setup using Docker Compose

## Prerequisites
- Node.js (v18 or higher recommended)
- Docker & Docker Compose (optional for containerized setup)
- MongoDB (if running locally without Docker)

## Setup Instructions

### 1. Environment Variables
Copy the `.env.example` file to create your local `.env` variables. Note that you may need a `.env` in backend root and frontend root for local development, or a single one if using Docker.

Run `cp .env.example .env`

### 2. Running with Docker (Recommended)
This will start MongoDB, the backend API, and the frontend React application.

Run `docker compose up --build`

- Frontend: `http://localhost:8080`
- Backend API: `http://localhost:5000/api`

### 3. Running Locally (Without Docker)

#### Backend Setup
1. Navigate to the backend directory (`cd backend`)
2. Install dependencies (`npm install`)
3. Run the development server (run command to start)

#### Frontend Setup
1. Navigate to the frontend directory (`cd frontend`)
2. Install dependencies (`npm install`)
3. Run the development server (run command to start)

## Folder Structure

```
├── backend/
│   ├── src/
│   │   ├── controllers/   # Route handlers
│   │   ├── middleware/    # Auth and error middlewares
│   │   ├── models/        # Mongoose schemas
│   │   ├── routes/        # Express route definitions
│   │   ├── utils/         # Helper functions (e.g., CSV export)
│   │   └── index.ts       # Application entry point
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # React Context (Auth)
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API communication (Axios)
│   │   └── App.tsx        # Main application component
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```
//
