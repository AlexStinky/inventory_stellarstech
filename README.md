# Inventory Mini System

## How to run
```bash
docker compose up --build
```
Frontend: http://localhost:3000  
Backend: http://localhost:5000

## Technologies
- Node.js + Express (backend)
- React + Vite (frontend)
- PostgreSQL (database)
- Docker Compose

## API endpoints
| Method | URL | Description |
|--------|-----|-------------|
| GET    | /products | Get all products |
| POST   | /products | Create product |
| PATCH  | /products/:id | Update product |
| DELETE | /products/:id | Delete product |

## Database
Table `products`: id, name, quantity, price, status, created_at

Status is calculated from quantity:
- quantity = 0 → out_of_stock
- quantity 1–5 → low_stock
- quantity > 5 → in_stock

## Docker
Three services: postgres, backend, frontend.  
Run with `docker compose up --build`.

## What is completed
- All CRUD operations
- Status based on quantity
- Docker Compose for all three services

## What is not completed
- Authentication
- Pagination

## AI Usage Report
- AI tool used: Claude
- What I used AI for: boilerplate code, Express routes, React component
- Example prompts:
  1. "Create Express REST API for products with PostgreSQL"
  2. "React component with table and form for CRUD"
  3. "Dockerfile for Node.js backend"
- What I changed manually: retry logic for DB connection, status badge styles
- What was difficult: timing issue between postgres and backend startup (solved with retry loop)