import { User } from "../models/User.js";

export const userService = {
  async login(data: { name?: string; email: string }) {
    let user = await User.findOne({ email: data.email });
    if (user) {
      // mark online
      user.online = true;
      await user.save();
      return user;
    }
    const newUser = await User.create({ name: data.name, email: data.email, online: true });
    return newUser;
  },

  async getOnlineUsers() {
    return User.find({ online: true });
  }
};
