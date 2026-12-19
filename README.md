# Event Registration Management System – Frontend

A responsive web application for managing event registrations, built using React and Vite. The application provides separate interfaces for users and organizers, with role-based access to event and registration management features.

## Live Application

https://event-registration-management-syste-three.vercel.app

## Backend API

https://eventregistrationmanagementsystem-api.onrender.com

## Tech Stack

- React 19
- Vite
- JavaScript
- React Router
- Axios
- Lucide React
- CSS

## Features

### User
- User registration and login.
- Browse available events.
- View event details.
- Register for events.
- View personal registrations.

### Organizer
- Organizer login.
- Organizer dashboard.
- Create new events.
- View and manage existing events.
- Edit event details.
- View registrations.
- View registrations for specific events.

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── api/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── pages/
│   │   ├── organizer/
│   │   └── user/
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Steps

1. Clone the repository.
2. Navigate to the frontend project directory.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

The frontend is configured to communicate with the deployed backend API.

## Production Build

```bash
npm run build
```

The production-ready files are generated in the `dist/` directory.

## Backend Integration

The frontend communicates with the Spring Boot REST API using Axios.

**Backend URL:**

https://eventregistrationmanagementsystem-api.onrender.com

JWT authentication is used for protected API requests. The authentication token is stored in local storage and attached to requests through an Axios interceptor.

## Deployment

Deployed on Vercel.

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Notes

- User and organizer interfaces are protected using role-based routing.
- Public signup creates USER accounts.
- Organizer functionality requires an organizer account provisioned separately.
- Environment files containing secrets or private configuration should not be committed to GitHub.