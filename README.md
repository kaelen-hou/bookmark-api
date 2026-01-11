# Bookmark API

A simple REST API for managing bookmarks, built with Bun, Hono, and Drizzle ORM.

## Tech Stack

- **Runtime**: [Bun](https://bun.sh)
- **Framework**: [Hono](https://hono.dev)
- **Database**: SQLite via `bun:sqlite`
- **ORM**: [Drizzle ORM](https://orm.drizzle.team)

## Getting Started

### Install dependencies

```bash
bun install
```

### Run database migrations

```bash
bun run db:migrate
```

### Start the server

```bash
bun run dev    # with hot reload
bun run start  # production
```

The API will be available at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint         | Description         |
|--------|------------------|---------------------|
| GET    | /bookmarks       | List all bookmarks  |
| GET    | /bookmarks/:id   | Get a bookmark      |
| POST   | /bookmarks       | Create a bookmark   |
| PATCH  | /bookmarks/:id   | Update a bookmark   |
| DELETE | /bookmarks/:id   | Delete a bookmark   |

### Example Requests

**Create a bookmark:**

```bash
curl -X POST http://localhost:3000/bookmarks \
  -H "Content-Type: application/json" \
  -d '{"url": "https://bun.sh", "title": "Bun", "description": "Fast JS runtime"}'
```

**List all bookmarks:**

```bash
curl http://localhost:3000/bookmarks
```

**Update a bookmark:**

```bash
curl -X PATCH http://localhost:3000/bookmarks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title"}'
```

**Delete a bookmark:**

```bash
curl -X DELETE http://localhost:3000/bookmarks/1
```

## Database

The API uses SQLite with the following schema:

| Field       | Type    | Description              |
|-------------|---------|--------------------------|
| id          | INTEGER | Primary key              |
| url         | TEXT    | Bookmark URL (required)  |
| title       | TEXT    | Display title            |
| description | TEXT    | Notes                    |
| createdAt   | TEXT    | ISO timestamp            |

### Database Commands

```bash
bun run db:generate  # Generate migrations after schema changes
bun run db:migrate   # Apply migrations
bun run db:studio    # Open Drizzle Studio
```

## Docker

### Build

```bash
docker build -t bookmark-api .
```

### Run

```bash
docker run -d -p 3000:3000 --name bookmark-api bookmark-api
```

### With persistent data

```bash
docker run -d -p 3000:3000 -v $(pwd)/data:/app/bookmarks.db --name bookmark-api bookmark-api
```

## License

MIT
