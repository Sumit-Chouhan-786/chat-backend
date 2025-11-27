import { Message } from "../models/Message.js";

export const chatService = {
  async sendMessage(payload: { sender: string; receiver: string; message: string }) {
    return Message.create(payload);
  },

  async getMessages(sender: string, receiver: string) {
    return Message.find({
      $or: [
        { sender, receiver },
        { sender: receiver, receiver: sender }
      ]
    }).sort({ createdAt: 1 });
  }
};
