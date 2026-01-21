# CommunityCare

CommunityCare is an offline-first mobile application for Community Health Workers, built with React Native (Expo) and Node.js (Fastify).

## Project Structure

- `backend/`: Node.js + Fastify + Prisma + PostgreSQL
- `mobile/`: React Native (Expo) + TypeScript + React Query

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL
- Expo Go (on mobile) or Android Studio / Xcode

### Backend Setup

1. Navigate to backend:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create `.env` with:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/communitycare?schema=public"
   JWT_SECRET="your-secret"
   PORT=3000
   ```
4. Run migrations and seed:
   ```bash
   npx prisma migrate dev
   npm run seed
   ```
5. Start server:
   ```bash
   npm run dev
   ```

### Mobile Setup

1. Navigate to mobile:
   ```bash
   cd mobile
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start Expo:
   ```bash
   npm start
   ```
4. Press `i` to run on iOS Simulator or `a` for Android Emulator.
   *Note: Update `API_URL` in `src/screens/LoginScreen.tsx` (or equivalent) to your machine's IP if testing on device.*

## Features

- **Authentication**: JWT based login/signup.
- **Patients**: CRUD operations for patient records.
- **Medications**: Track patient medications.
- **Appointments**: Schedule and view appointments.
- **Offline Sync**: Basic architecture for queuing offline mutations.

## CI/CD

GitHub Actions workflow is located in `.github/workflows/ci.yml`.
