import { Server as IOServer } from "socket.io";
import http from "http";
import { User } from "../models/User.js";

export function createSocket(server: http.Server) {
  const io = new IOServer(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("user-online", async (payload: { email: string }) => {
      try {
        if (payload?.email) {
          await User.updateOne({ email: payload.email }, { online: true }, { upsert: true });
          const online = await User.find({ online: true });
          io.emit("online-users", online);
        }
      } catch (err) {
        console.error("user-online error:", err);
      }
    });

    socket.on("send-message", (data) => {
      // broadcast to all (or optimize to rooms later)
      io.emit("receive-message", data);
    });

    socket.on("logout", async (payload: { email: string }) => {
      try {
        if (payload?.email) {
          await User.updateOne({ email: payload.email }, { online: false });
          const online = await User.find({ online: true });
          io.emit("online-users", online);
        }
      } catch (err) {
        console.error("logout error:", err);
      }
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });
}
