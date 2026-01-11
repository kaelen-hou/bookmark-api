import { Hono } from "hono";
import { logger } from "hono/logger";
import bookmarkRoutes from "./routes/bookmarks";

const app = new Hono();

app.use("*", logger());

app.get("/", (c) => {
  return c.json({ message: "Bookmark Manager API" });
});

app.route("/bookmarks", bookmarkRoutes);

export default {
  port: 3000,
  fetch: app.fetch,
};
