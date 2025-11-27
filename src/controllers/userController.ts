import { IncomingMessage, ServerResponse } from "http";
import { userService } from "../services/userService.js";

function parseBody(req: IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => body += chunk);
    req.on("end", () => {
      try {
        if (!body) return resolve({});
        resolve(JSON.parse(body));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

export const userController = {
  async login(req: IncomingMessage, res: ServerResponse) {
    try {
      const data = await parseBody(req);
      if (!data?.email) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "email required" }));
        return;
      }
      const user = await userService.login({ name: data.name, email: data.email });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(user));
    } catch (err) {
      console.error("login error:", err);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "internal" }));
    }
  },

  async getOnlineUsers(_req: IncomingMessage, res: ServerResponse) {
    try {
      const users = await userService.getOnlineUsers();
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(users));
    } catch (err) {
      console.error("getOnlineUsers error:", err);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "internal" }));
    }
  }
};
