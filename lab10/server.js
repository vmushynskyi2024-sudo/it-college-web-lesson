import http from "http";
import { todos } from "./data.js";

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === "/" && (req.method === "GET" || req.method === "HEAD")) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(`
      <!DOCTYPE html>
      <html lang="uk">
      <head>
        <meta charset="UTF-8">
        <title>Node.js Server — Василь Мушинський (КН-310)</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #111014; color: #f4f2ee; min-height: 100vh; margin: 0; display: grid; place-items: center; padding: 20px; }
          .panel { background: #1f1e25; border: 1px solid #2e2c38; border-top: 3px solid #f59e0b; max-width: 520px; width: 100%; padding: 32px; border-radius: 16px; text-align: center; }
          .pill { display: inline-block; font-family: monospace; font-size: 12px; color: #f59e0b; background: rgba(245,158,11,0.14); padding: 4px 12px; border-radius: 999px; margin-bottom: 12px; }
          h1 { margin: 0 0 10px; font-size: 25px; }
          p { color: #a6a2b0; margin: 0 0 20px; }
          a { display: inline-block; padding: 10px 18px; border-radius: 10px; background: linear-gradient(135deg, #f59e0b, #fb7185); color: #111014; text-decoration: none; font-family: monospace; font-weight: 700; }
        </style>
      </head>
      <body>
        <div class="panel">
          <div class="pill">Лабораторна робота №10 · Node.js HTTP</div>
          <h1>HTTP-сервер на Node.js працює!</h1>
          <p>Студент: <strong>Василь Мушинський</strong> · КН-310 (ID #15)</p>
          <a href="/api/v1/todoItem">GET /api/v1/todoItem →</a>
        </div>
      </body>
      </html>
    `);
  } else if (req.url === "/api/v1/todoItem" && (req.method === "GET" || req.method === "HEAD")) {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    res.end(JSON.stringify(todos));
  } else {
    res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ message: "Маршрут не знайдено" }));
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Сервер запущено: http://0.0.0.0:${PORT}`);
});
