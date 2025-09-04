# AdTech AI Platform — Starter Repo

This is a **starter scaffold** for the AdTech AI Platform backend. It provides a minimal, runnable Django project with placeholder apps and API endpoints to help you iterate quickly.

## Contents
- `backend/` — Django project and apps:
  - `accounts/` — authentication & RBAC placeholders
  - `campaigns/` — campaign models + simple API
  - `ai_engine/` — AI integration placeholders (OpenAI / Stable Diffusion)
  - `adapi/` — ad network connector placeholders (Meta, Google, TikTok, YouTube)
- `docker/` — Dockerfile & docker-compose skeleton
- `requirements.txt`

## Quick start (development)
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r ../requirements.txt
python manage.py migrate
python manage.py runserver
```

This scaffold uses **SQLite** by default. For production, update `backend/settings.py` to use PostgreSQL and configure environment variables.

## Zip
If you downloaded this repo from the attached zip, extract and follow Quick start above.

Happy building 🚀


## Additional features added
- WebSocket route `/ws/updates/` (Channels) broadcasting campaign create/update events.
- JWT auth endpoints at `/api/auth/token/` and `/api/auth/token/refresh/` (SimpleJWT).
- Frontend login page and axios Authorization header handling.
- OAuth2 placeholder endpoints for Meta and Google at `/api/adapi/oauth/<provider>/start/` and `/api/adapi/oauth/<provider>/callback/`.
- docker-compose now includes `db` (Postgres), `redis`, `web`, and `frontend` services.
