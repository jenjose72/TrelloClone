# TrelloClone

A full-stack Trello clone built with React, Node.js, and PostgreSQL.

## 🚀 Tech Stack

### Frontend
- **React (Vite)**: Component-based UI.
- **Tailwind CSS**: Modern styling.
- **TanStack Query (React Query)**: Data fetching, caching, and optimistic updates.
- **dnd-kit**: Robust drag-and-drop experience for lists and cards.
- **Lucide React**: Beautiful icons.
- **Zustand**: Lightweight state management for UI.
- **Axios**: HTTP client for API communication.

### Backend
- **Node.js (Express)**: Server framework.
- **Prisma**: Type-safe ORM for PostgreSQL.
- **PostgreSQL**: Relational database (setup for Neon DB/Postgres).
- **Zod**: Schema validation for requests.
- **Morgan/Helmet/Cors**: Standard Express middleware for logging, security, and CORS.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm or yarn
- A PostgreSQL database (e.g., [Neon](https://neon.tech/))

### 1. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add your variables:
   ```env
   DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"
   CLIENT_URL="http://localhost:5173"
   NODE_ENV="development"
   ```
4. Run migrations and seed the database:
   ```bash
   npx prisma migrate dev
   npm run db:seed
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🧠 Assumptions

1. **Database**: We assume a PostgreSQL database is accessible via the `DATABASE_URL` provided in the environment variables.
2. **Environment**: The project assumes a local development environment using Node.js and standard package managers.
3. **CORS**: The server assumes the client is running on `http://localhost:5173` unless otherwise specified in `CLIENT_URL`.
4. **Data Persistence**: All board data is stored in the relational database, and migrations must be applied before use.
