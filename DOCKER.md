# Docker Deployment Guide

This guide explains how to run the entire School Management System (frontend + backend) using Docker Compose.

## Quick Start

```bash
# From the workspace root
docker-compose up --build
```

Then navigate to **`http://localhost`** to access the application.

## What Gets Started

Running `docker-compose up --build` will start:

1. **PostgreSQL Database** – Shared by all microservices
2. **Microservices:**
   - Auth Service (port 8001)
   - Student Service (port 8005)
   - Staff Service (port 8006)
   - Curriculum Service (port 8002)
   - Finance Service (port 8004)
   - Notification Service (port 8003)
3. **API Gateway** (port 8000) – Routes requests to appropriate services
4. **React Frontend** (port 80) – Nginx reverse proxy

## Service URLs

When running with Docker Compose:

| Service | URL | Internal Access |
|---------|-----|-----------------|
| **Frontend** | `http://localhost` | Nginx on port 80 |
| **Auth Service** | `http://localhost:8001` | `http://auth_service:8000` |
| **Student Service** | `http://localhost:8005` | `http://student_service:8000` |
| **Staff Service** | `http://localhost:8006` | `http://staff_service:8000` |
| **Curriculum Service** | `http://localhost:8002` | `http://curriculum_service:8000` |
| **Finance Service** | `http://localhost:8004` | `http://finance_service:8000` |
| **Notification Service** | `http://localhost:8003` | `http://notification_service:8000` |
| **API Gateway** | `http://localhost:8000` | `http://gateway_service:8000` |
| **PostgreSQL** | `localhost:5432` | `postgres:5432` |

> **Note:** Frontend accesses backend services through the Nginx proxy (relative paths `/api`), not directly.

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Docker Host                        │
│  ┌──────────────────────────────────────────────┐  │
│  │            ism_network (bridge)               │  │
│  │  ┌──────────────┐          ┌──────────────┐ │  │
│  │  │   Frontend   │          │  PostgreSQL  │ │  │
│  │  │   (Nginx)    │◄────────► │     (DB)     │ │  │
│  │  │   Port 80    │          │ Port 5432    │ │  │
│  │  └──────────────┘          └──────────────┘ │  │
│  │         ▲                          ▲         │  │
│  │         │                          │         │  │
│  │         └──────────┬───────────────┘         │  │
│  │                    │                         │  │
│  │   ┌────────────────┼────────────────┐       │  │
│  │   │ Backend Services (Internal IPs) │       │  │
│  │   │  • auth_service:8000            │       │  │
│  │   │  • student_service:8000         │       │  │
│  │   │  • staff_service:8000           │       │  │
│  │   │  • curriculum_service:8000      │       │  │
│  │   │  • gateway_service:8000         │       │  │
│  │   └────────────────────────────────┘       │  │
│  │                                              │  │
│  └──────────────────────────────────────────────┘  │
│                                                     │
│  External Access (via exposed ports):             │
│  • http://localhost        → Frontend             │
│  • http://localhost:8001   → Auth (direct)        │
│  • http://localhost:8005   → Student (direct)     │
│  • etc.                                           │
└─────────────────────────────────────────────────────┘
```

## Common Docker Compose Commands

### Start Services

```bash
# Start all services with fresh builds
docker-compose up --build

# Start services in background
docker-compose up -d --build

# Start only specific services
docker-compose up --build frontend auth_service student_service
```

### Stop Services

```bash
# Stop all running containers
docker-compose stop

# Stop and remove containers
docker-compose down

# Stop, remove containers, and delete volumes (clears database)
docker-compose down -v
```

### View Logs

```bash
# View all logs
docker-compose logs

# Follow logs from frontend
docker-compose logs -f frontend

# Follow logs from auth service
docker-compose logs -f auth_service

# View last 50 lines
docker-compose logs --tail=50
```

### Rebuild After Code Changes

```bash
# Rebuild all images
docker-compose up --build

# Rebuild only frontend
docker-compose up --build frontend

# Rebuild only student service
docker-compose up --build student_service

# Rebuild without starting (build-only)
docker-compose build --no-cache
```

### Execute Commands in Containers

```bash
# Seed database with demo data
docker-compose exec auth_service python seed_db.py

# Access a shell in the frontend container
docker-compose exec frontend sh

# Access a shell in a backend service
docker-compose exec student_service bash
```

### Database Management

```bash
# View database logs
docker-compose logs postgres

# Connect to PostgreSQL (requires psql installed)
psql -h localhost -U root -d ISM

# Backup database
docker-compose exec postgres pg_dump -U root ISM > backup.sql

# Restore database from backup
cat backup.sql | docker-compose exec -T postgres psql -U root -d ISM
```

## Troubleshooting

### Services not connecting to each other

**Issue:** Services can't reach each other or the database.

**Solution:** Ensure services are on the same network. Check the `ism_network` in docker-compose.yml is defined and all services reference it.

```bash
docker network ls
docker network inspect ism_network
```

### Frontend displays blank page or 404

**Issue:** Frontend builds but doesn't show the app.

**Solution:** 
1. Check Nginx logs: `docker-compose logs frontend`
2. Ensure nginx.conf is correct and proxying `/api` routes
3. Check browser console for errors

### Services fail to start

**Issue:** Container exits immediately.

**Solution:**
1. Check logs: `docker-compose logs <service_name>`
2. Verify DATABASE_URL environment variable is correct
3. Ensure PostgreSQL is healthy: `docker-compose ps`
4. Check volumes are not corrupted: `docker-compose down -v && docker-compose up --build`

### Port conflicts

**Issue:** Port already in use.

**Solution:**
1. Find process using the port: `lsof -i :<port>`
2. Stop conflicting service: `docker-compose down`
3. Or change port in docker-compose.yml (external port mapping)

### Slow builds

**Issue:** First `docker-compose up --build` takes too long.

**Reason:** Docker builds images from scratch, installs dependencies, etc.

**Solution:** 
- This is normal; first build takes 2-5 minutes
- Subsequent builds are much faster due to layer caching
- Use `docker-compose build --no-cache` only when necessary

## Frontend-Backend Communication

### From Frontend (Browser)

Browser makes request to Nginx on port 80:
```
POST http://localhost/api/auth/login
```

### Nginx Proxies To

Nginx internally routes to the backend service:
```
POST http://auth_service:8000/api/auth/login
```

This is configured in `frontend/nginx.conf` with proxy_pass rules.

## Environment Variables

The `.env` file in `frontend/` is ignored in Docker. Instead, the `docker-compose.yml` passes environment variables to containers:

```yaml
frontend:
  environment:
    VITE_API_BASE: /api
    VITE_AUTH_BASE: /api
    VITE_STUDENT_BASE: /api
    VITE_STAFF_BASE: /api
```

To change these, edit `docker-compose.yml` and rebuild.

## Production Considerations

For production deployment:

1. **Use a real reverse proxy** (Nginx/Apache) instead of Dockerfile-based Nginx
2. **Use secrets management** (Docker Secrets, Kubernetes, HashiCorp Vault)
3. **Enable HTTPS/TLS** for all services
4. **Use an external database** instead of containerized PostgreSQL
5. **Set resource limits** in docker-compose.yml
6. **Use a container orchestrator** (Kubernetes, Docker Swarm)
7. **Implement health checks** and auto-restart policies
8. **Monitor containers** with tools like Prometheus, ELK
9. **Use CI/CD** to build and push images to a registry

## Further Reading

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [ISM Backend Repository](https://github.com/Zeph-hub/ISM)
