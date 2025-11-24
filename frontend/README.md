# Frontend - Task Management App

A modern, responsive Next.js application for managing tasks with authentication and real-time updates.

## Features

- ✅ Login and Registration pages
- ✅ Protected routes with JWT authentication
- ✅ Automatic token refresh
- ✅ Task Dashboard with filtering and search
- ✅ CRUD operations for tasks
- ✅ Responsive design (mobile and desktop)
- ✅ Toast notifications
- ✅ TypeScript throughout

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the frontend directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The app will run on `http://localhost:3001`

## Pages

- `/` - Redirects to login or dashboard
- `/login` - User login page
- `/register` - User registration page
- `/dashboard` - Task management dashboard

## Features

### Authentication
- Login and registration forms
- Automatic token storage in cookies
- Automatic refresh token handling
- Protected routes

### Task Dashboard
- View all tasks with pagination
- Filter tasks by status (Pending, In Progress, Completed)
- Search tasks by title
- Create new tasks
- Edit existing tasks
- Delete tasks
- Toggle task status

### Design
- Responsive layout (mobile and desktop)
- Modern UI with Tailwind CSS
- Toast notifications for user feedback
- Smooth transitions and animations

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

