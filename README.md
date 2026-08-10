# TeamHub API

A small Express + Prisma API for learning authentication, validation, and database-backed registration.

## Features
- Express server with routing
- Prisma + PostgreSQL integration
- User registration and login flow
- Validation and error handling
- Basic tests

## Requirements
- Node.js 20+
- Docker (optional, for local PostgreSQL)

## Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Copy environment variables
   ```bash
   cp .env.example .env
   ```
3. Start PostgreSQL (optional)
   ```bash
   docker compose up -d postgres
   ```
4. Generate Prisma client and run migrations
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
5. Start the app
   ```bash
   npm run dev
   ```

## Available endpoints
- GET /health
- POST /auth/register
- POST /auth/login

## Testing
```bash
npm test
```

## Build
```bash
npm run build
```
