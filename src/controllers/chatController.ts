import { IncomingMessage, ServerResponse } from "http";
import { chatService } from "../services/chatService.js";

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

export const chatController = {
  async sendMessage(req: IncomingMessage, res: ServerResponse) {
    try {
      const data = await parseBody(req);
      if (!data?.sender || !data?.receiver || !data?.message) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "sender, receiver and message required" }));
        return;
      }
      const msg = await chatService.sendMessage({
        sender: data.sender,
        receiver: data.receiver,
        message: data.message
      });
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(msg));
    } catch (err) {
      console.error("sendMessage error:", err);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "internal" }));
    }
  },

  async getMessages(req: IncomingMessage, res: ServerResponse) {
    try {
      const url = new URL(req.url || "/", "http://localhost");
      const sender = url.searchParams.get("sender") || "";
      const receiver = url.searchParams.get("receiver") || "";

      if (!sender || !receiver) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "sender and receiver query params required" }));
        return;
      }

      const msgs = await chatService.getMessages(sender, receiver);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(msgs));
    } catch (err) {
      console.error("getMessages error:", err);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "internal" }));
    }
  }
};
