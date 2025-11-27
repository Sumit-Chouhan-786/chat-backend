import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: false },
  email: { type: String, required: true, unique: true },
  online: { type: Boolean, default: false }
}, { timestamps: true });

export const User = mongoose.model("User", userSchema);
