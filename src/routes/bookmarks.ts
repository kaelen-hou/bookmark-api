import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { bookmarks, type NewBookmark } from "../db/schema";

const app = new Hono();

// List all bookmarks
app.get("/", async (c) => {
  const allBookmarks = await db.select().from(bookmarks);
  return c.json(allBookmarks);
});

// Get a single bookmark
app.get("/:id", async (c) => {
  const id = parseInt(c.req.param("id"));
  const bookmark = await db
    .select()
    .from(bookmarks)
    .where(eq(bookmarks.id, id))
    .get();

  if (!bookmark) {
    return c.json({ error: "Bookmark not found" }, 404);
  }
  return c.json(bookmark);
});

// Create a bookmark
app.post("/", async (c) => {
  const body = await c.req.json<NewBookmark>();

  if (!body.url) {
    return c.json({ error: "URL is required" }, 400);
  }

  const result = await db.insert(bookmarks).values(body).returning();
  return c.json(result[0], 201);
});

// Update a bookmark
app.patch("/:id", async (c) => {
  const id = parseInt(c.req.param("id"));
  const body = await c.req.json<Partial<NewBookmark>>();

  const existing = await db
    .select()
    .from(bookmarks)
    .where(eq(bookmarks.id, id))
    .get();

  if (!existing) {
    return c.json({ error: "Bookmark not found" }, 404);
  }

  const result = await db
    .update(bookmarks)
    .set(body)
    .where(eq(bookmarks.id, id))
    .returning();

  return c.json(result[0]);
});

// Delete a bookmark
app.delete("/:id", async (c) => {
  const id = parseInt(c.req.param("id"));

  const existing = await db
    .select()
    .from(bookmarks)
    .where(eq(bookmarks.id, id))
    .get();

  if (!existing) {
    return c.json({ error: "Bookmark not found" }, 404);
  }

  await db.delete(bookmarks).where(eq(bookmarks.id, id));
  return c.json({ message: "Bookmark deleted" });
});

export default app;
