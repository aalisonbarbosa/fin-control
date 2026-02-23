import { prisma } from "../lib/prisma";

export const transactionService = {
  async createTransaction(transactionData: any) {
    await prisma.$transaction(async (prisma) => {
      const user = await prisma.user.findFirst({
        where: {
          id: transactionData.userId,
        },
      });

      if (!user) {
        throw new Error("User not found");
      }
      
      await prisma.transaction.create({
        data: transactionData,
      });
    });
  },

  async getTransactionsByUserId(userId: string) {
    return await prisma.transaction.findMany({
      where: {
        userId,
      },
    });
  },

  async getTransactionById(id: string) {
    return await prisma.transaction.findUnique({
      where: {
        id,
      },
    });
  },

  async deleteTransaction(id: string) {
    await prisma.transaction.delete({
      where: {
        id,
      },
    });
  },

  async updateTransaction(id: string, transactionData: any) {
    await prisma.transaction.update({
      where: {
        id,
      },
      data: transactionData,
    });
  },
};
