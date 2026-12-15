// Tiny local to-do app: serves index.html and keeps tasks in todos.json. No dependencies.
// Run: npm run todo  ->  http://localhost:4000
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";

const DIR = new URL(".", import.meta.url);
const FILE = new URL("todos.json", DIR);
const PORT = 4000;

const load = async () => JSON.parse(await readFile(FILE, "utf8").catch(() => "[]"));
const save = (todos) => writeFile(FILE, JSON.stringify(todos, null, 2) + "\n");

const body = async (req) => {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 20_000) throw new Error("too big");
  }
  return JSON.parse(raw || "{}");
};

const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

createServer(async (req, res) => {
  const send = (code, data, type = "application/json") => {
    res.writeHead(code, { "Content-Type": type });
    res.end(type === "application/json" ? JSON.stringify(data) : data);
  };
  try {
    const { pathname } = new URL(req.url, "http://localhost");
    if (req.method === "GET" && pathname === "/") return send(200, await readFile(new URL("index.html", DIR)), "text/html");
    if (pathname !== "/api/todos") return send(404, { error: "not found" });

    const todos = await load();
    if (req.method === "GET") return send(200, todos);

    const input = await body(req);
    if (req.method === "POST") {
      const title = text(input.title, 200);
      if (!title) return send(400, { error: "title is required" });
      todos.push({ id: randomUUID(), title, description: text(input.description, 2000), done: false, created: new Date().toISOString() });
    } else if (req.method === "PATCH") {
      const todo = todos.find((t) => t.id === input.id);
      if (!todo) return send(404, { error: "no such task" });
      if ("done" in input) todo.done = Boolean(input.done);
      if ("title" in input) {
        const title = text(input.title, 200);
        if (!title) return send(400, { error: "title is required" });
        todo.title = title;
      }
      if ("description" in input) todo.description = text(input.description, 2000);
    } else if (req.method === "DELETE") {
      const i = todos.findIndex((t) => t.id === input.id);
      if (i === -1) return send(404, { error: "no such task" });
      todos.splice(i, 1);
    } else return send(405, { error: "method not allowed" });

    await save(todos);
    send(200, todos);
  } catch (err) {
    send(400, { error: String(err.message || err) });
  }
}).listen(PORT, "127.0.0.1", () => console.log(`To-do app: http://localhost:${PORT}`));
