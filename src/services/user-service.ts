import { prisma } from "../lib/prisma";

interface UserData {
    name: string;
    email: string;
    password: string;
}

export const userService = {
  async createUser(userData: UserData) {
    await prisma.user.create({
      data: userData,
    });
  },

  async getUserByEmail(email: string) {
    return await prisma.user.findUnique({
      where: {
        email,
      },
    });
  },
};
