# Computational Intelligence Lab Client

The client is the web application for the Computational Intelligence Lab. It is built with Next.js App Router, React, and Tailwind CSS, and connects to the CILab API server.

## Features

- Public lab pages for research, news, schedules, and lab information
- Registration, login, and password reset flows
- User profiles, research uploads, and collaboration features
- Dashboard pages for member and administrative workflows

## Requirements

- Node.js
- npm
- A running CILab server

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` in the project root and set the API server URL:

   ```env
   NEXT_PUBLIC_SERVER_URL=http://localhost:8000
   ```

   Set this to the deployed server URL when using a non-local environment.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

- `app/` — App Router pages and global styles
- `components/` — Shared layout, page sections, and UI components
- `lib/api/` — API clients used to communicate with the server
- `lib/types/` — Shared client-side TypeScript types
- `public/` — Static assets

The client expects the API server to be available at `NEXT_PUBLIC_SERVER_URL`. See the [server README](../CILab-Server/README.md) for backend setup.
