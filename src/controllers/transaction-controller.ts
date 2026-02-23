import { FastifyReply, FastifyRequest } from "fastify";
import { transactionService } from "../services/transaction-service";
import z from "zod";

const transactionSchema = z.object({
  amount: z.number(),
  description: z.string().min(1, "Description is required"),
  date: z
    .string()
    .refine((date) => !isNaN(Date.parse(date)), {
      message: "Invalid date format",
    })
    .optional(),
  type: z.enum(["INCOME", "EXPENSE"]),
  userId: z.string().uuid("Invalid user ID"),
  categoryId: z.string(), //.uuid("Invalid category ID"),
});

export const transactionController = {
  async createTransaction(req: FastifyRequest, reply: FastifyReply) {
    const pasreResult = transactionSchema.safeParse(req.body);

    if (!pasreResult.success) {
      return reply.status(400).send({
        error: "Validation failed",
      });
    }

    const { amount, description, date, type, userId, categoryId } =
      pasreResult.data;

    try {
      await transactionService.createTransaction({
        amount,
        description,
        date: date ? new Date(date) : new Date(),
        type,
        userId,
        categoryId,
      });

      return reply
        .status(201)
        .send({ message: "Transaction created successfully" });
    } catch (error) {
      return reply.status(500).send({
        error: "Failed to create transaction",
      });
    }
  },

  async getTransactionsByUserId(
    req: FastifyRequest<{ Params: { userId: string } }>,
    reply: FastifyReply,
  ) {
    const userId = req.params.userId;
    try {
      const transactions = await transactionService.getTransactionsByUserId(userId);

      return reply.send(transactions);
    } catch (error) {
      return reply.status(500).send({
        error: "Failed to retrieve transactions",
      });
    }
  },

  async getTransactionById(
    req: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply,
  ) {
    const id = req.params.id;
    try {
      const transaction = await transactionService.getTransactionById(id);

      if (!transaction) {
        return reply.status(404).send({
          error: "Transaction not found",
        });
      }

      return reply.send(transaction);
    } catch (error) {
      return reply.status(500).send({
        error: "Failed to retrieve transaction",
      });
    }
  },

  async deleteTransaction(
    req: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply,
  ) {
    const id = req.params.id;

    try {
      await transactionService.deleteTransaction(id);

      return reply.send({ message: "Transaction deleted successfully" });
    } catch (error) {
      return reply.status(500).send({
        error: "Failed to delete transaction",
      });
    }
  },

  async updateTransaction(
    req: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply,
  ) {
    const id = req.params.id;
    const pasreResult = transactionSchema.safeParse(req.body);

    if (!pasreResult.success) {
      return reply.status(400).send({
        error: "Validation failed",
      });
    }

    const { amount, description, date, type, userId } = pasreResult.data;

    try {
      await transactionService.updateTransaction(id, {
        amount,
        description,
        date: date ? new Date(date) : new Date(),
        type,
        userId,
      });

      return reply.send({ message: "Transaction updated successfully" });
    } catch (error) {
      return reply.status(500).send({
        error: "Failed to update transaction",
      });
    }
  },
};
