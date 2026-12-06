# Computational Intelligence Lab Client

The client is the web application for the Computational Intelligence Lab. It is built with Next.js App Router, React, and Tailwind CSS, and connects to the CILab API server.

## Features by role

The application has three account roles: `USER`, `MEMBER`, and `ADMIN`. The academic role in a user's profile (for example, student or faculty) is separate from these application permissions.

### Public visitors

- Explore the lab home page and information pages, including About Us, Research, News, and Schedule.
- Browse and search published research, and view public announcements and schedules.
- Register, verify an account, sign in, or request a password reset.

### Registered users (`USER`)

- Use the dashboard profile to update account information and manage an avatar.
- Create or revoke a link to share research contributions.
- Request member access and check the membership request status.
- Browse members and send research access requests to members, with an optional message and expiry; view and manage sent requests.
- Use public research, news, schedule, and lab information pages.

`USER` accounts do not have the member upload tools or received access-request inbox.

### Members (`MEMBER`)

Members have registered-user features and can also:

- Upload papers and presentations with publication, author, event, and other descriptive details.
- View upload statistics and manage their own upload history, including downloading, editing, replacing, or deleting submissions.
- Review received research access requests, accept or decline them, and upload requested papers.

Member submissions are subject to administrator moderation before appearing as approved research.

### Administrators (`ADMIN`)

Administrators have member-level tools and can also:

- Manage user accounts, application roles, account status, and membership requests.
- Moderate paper and presentation submissions, preview or download files, approve or reject submissions with a review note, and feature approved papers.
- Create and manage schedule availability.
- Create and manage announcements, notices, and seminars, including audience, priority, publication timing, event details, and PDF posters.
- Review and make decisions on access requests, and view platform analytics.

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
