# Backend - Task Management API

A TypeScript-based REST API for task management with JWT authentication using Prisma ORM and PostgreSQL.

## Features

- ✅ User authentication (Register, Login, Logout)
- ✅ JWT access tokens (short-lived) and refresh tokens (long-lived)
- ✅ Password hashing with bcrypt
- ✅ Task CRUD operations
- ✅ Task pagination, filtering, and searching
- ✅ TypeScript throughout
- ✅ Input validation with Zod

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/user?schema=public"
   JWT_ACCESS_SECRET=your_access_token_secret_key_here_change_in_production
   JWT_REFRESH_SECRET=your_refresh_token_secret_key_here_change_in_production
   ACCESS_TOKEN_EXPIRY=15m
   REFRESH_TOKEN_EXPIRY=7d
   PORT=3000
   ```

3. **Generate Prisma Client:**
   ```bash
   npm run prisma:generate
   ```

4. **Run database migrations:**
   ```bash
   npm run prisma:migrate
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user

### Tasks

- `GET /tasks` - Get tasks (supports pagination, filtering, search)
  - Query params: `page`, `limit`, `status`, `search`
- `POST /tasks` - Create a new task
- `GET /tasks/:id` - Get task by ID
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task
- `PATCH /tasks/:id/toggle` - Toggle task status

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio

