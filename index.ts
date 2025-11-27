import dotenv from "dotenv";
dotenv.config(); 

import { connectDB } from "./src/config/database";
import { httpServer } from "./src/server/httpServer";
import { createSocket } from "./src/server/socketServer";

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB();
  createSocket(httpServer);

  httpServer.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
  });
}

start().catch(err => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
