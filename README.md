# Alumni Platform

A full-stack multi-tenant alumni networking platform built with Django REST Framework and React + TypeScript.

## Project Structure

### Backend (Django)

```
backend/
├── manage.py
├── requirements.txt
├── .env
├── alumni_platform/          # Django project
│   ├── settings/             # Split settings (base, dev, prod)
│   ├── urls.py
│   ├── wsgi.py
│   ├── asgi.py              # WebSocket support
│   ├── routing.py           # WebSocket routing
│   └── celery.py            # Celery configuration
└── apps/
    ├── core/                # College, User models
    ├── accounts/            # Auth, registration, profile
    ├── directory/           # Alumni/Student directory
    ├── connections/         # Connection requests
    ├── posts/              # LinkedIn-style feed
    ├── chat/               # Real-time messaging
    ├── jobs/               # Job postings
    └── events/             # Events & mentorship
```

### Frontend (React + TypeScript)

```
frontend/
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── src/
    ├── routes/              # Route definitions
    ├── pages/               # Page components
    ├── components/          # Reusable components
    ├── store/               # Redux store & slices
    ├── api/                 # API client & endpoints
    ├── hooks/               # Custom React hooks
    ├── utils/               # Utility functions
    └── styles/              # Global styles
```

## Features

- **Multi-tenant Architecture**: Each college has isolated data
- **Authentication**: JWT-based auth with token refresh
- **Real-time Chat**: WebSocket-powered messaging
- **Social Feed**: LinkedIn-style posts with likes and comments
- **Alumni Directory**: Search and filter alumni/students
- **Connections**: Send and manage connection requests
- **Job Board**: Post and apply for jobs
- **Events**: Create and register for events

## Setup Instructions

### Backend Setup

1. Create a virtual environment:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Configure environment variables in `.env`:
   - Update `SECRET_KEY`, database credentials, etc.

4. Run migrations:
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. Create a superuser:
   ```bash
   python manage.py createsuperuser
   ```

6. Run the development server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Configure environment variables in `.env`:
   - Update API URLs if needed

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Access the application at `http://localhost:5173`

## Technology Stack

### Backend
- Django 5.0.1
- Django REST Framework 3.14.0
- Django Channels 4.0.0 (WebSockets)
- MySQL 8.0+
- Redis (for Channels and Celery)
- Celery (async tasks)

### Frontend
- React 18
- TypeScript
- Vite
- Redux Toolkit
- React Router v6
- Axios
- TailwindCSS
- React Query

## API Endpoints

- `/api/accounts/` - Authentication & user management
- `/api/core/` - Colleges and core models
- `/api/directory/` - Alumni and student directory
- `/api/connections/` - Connection requests
- `/api/posts/` - Social feed posts
- `/api/chat/` - Chat rooms and messages
- `/api/jobs/` - Job postings and applications
- `/api/events/` - Events and registrations

## WebSocket Endpoints

- `/ws/chat/<room_id>/` - Real-time chat

## Development Notes

- The backend uses MySQL 8.0+. Update `DATABASE_*` settings in `.env` for your setup.
- Make sure to create the database first: `CREATE DATABASE alumni_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
- Redis is required for WebSocket support and Celery.
- The frontend proxies API requests to `http://localhost:8000` in development.
- Multi-tenancy is implemented via the `College` model with foreign key relationships.

## License

MIT
# AC-new
