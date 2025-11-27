import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // Load ENV first!

const MONGO_URI = process.env.MONGO_URI as string;

export async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}
