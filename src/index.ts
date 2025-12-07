import { Hono } from "hono";
import { questions } from "./services/questions";
import { grade } from "./services/grade";

const app = new Hono();

app.get("/questions", (c) => {
  return c.json(questions());
});

app.post("/grade", async (c) => {
  const body = await c.req.json();
  return c.json(grade(body));
});

export default app;
