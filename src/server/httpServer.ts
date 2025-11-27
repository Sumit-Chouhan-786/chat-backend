import http from "http";
import { router } from "../routes/router.js";

export const httpServer = http.createServer((req, res) => {
  // Basic CORS for development
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  router(req, res).catch ? undefined : null;
});
