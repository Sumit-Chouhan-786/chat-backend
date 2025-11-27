import { IncomingMessage, ServerResponse } from "http";
import { userController } from "../controllers/userController";
import { chatController } from "../controllers/chatController";

export async function router(req: IncomingMessage, res: ServerResponse) {
  const url = req.url || "/";
  const method = req.method || "GET";

  if (url === "/login" && method === "POST") {
    return userController.login(req, res);
  }

  if (url === "/users" && method === "GET") {
    return userController.getOnlineUsers(req, res);
  }

  if (url === "/send-message" && method === "POST") {
    return chatController.sendMessage(req, res);
  }

  if (url.startsWith("/messages") && method === "GET") {
    return chatController.getMessages(req, res);
  }

  // health check
  if (url === "/health" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Route Not Found");
}
