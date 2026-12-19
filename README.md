# Event Registration Management System – Frontend

A responsive event registration application built using React and Vite, with separate interfaces for users and organizers.

## Live Deployment

- **Frontend:** https://event-registration-management-syste-three.vercel.app
- **Backend API:** https://eventregistrationmanagementsystem-api.onrender.com

## Repositories Involved

- **Frontend:** https://github.com/Hanshika42/EventRegistrationManagementSystem-Frontend
- **Backend:** https://github.com/Hanshika42/EventRegistrationManagementSystem_API

## Technology Stack

- React 19
- Vite
- JavaScript
- React Router
- Axios
- Lucide React
- CSS

## Features

### USER
- User registration and login.
- Browse available events and view event details.
- Register for events.
- View personal registrations and their status.

### ORGANIZER
- Organizer login and dashboard.
- Create, view, update, and delete events.
- View registrations for events.
- Manage event information.

## Authentication and Backend Integration

- Communicates with the Spring Boot REST API using Axios.
- Uses JWT authentication for protected requests.
- Stores the authentication token in local storage.
- Attaches the JWT to API requests through an Axios interceptor.
- Uses role-based routing to protect USER and ORGANIZER pages.
- Public signup creates USER accounts; organizer accounts are provisioned separately.

## Local Setup

### Prerequisites
- Node.js
- npm
- Git

### Run the application

1. Clone the repository:

```bash
git clone https://github.com/Hanshika42/EventRegistrationManagementSystem-Frontend.git
```

2. Navigate into the project:

```bash
cd EventRegistrationManagementSystem-Frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Production Build

```bash
npm run build
```

The production files are generated in the `dist/` directory.

To check code quality:

```bash
npm run lint
```

## Deployment

The frontend is deployed on Vercel.

- **Framework:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`

The application communicates with the deployed Spring Boot backend.

