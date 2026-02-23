import { FastifyInstance } from "fastify";
import { transactionController } from "../controllers/transaction-controller";

export const transactionRoutes = async (fastify: FastifyInstance) => {
    fastify.post("/transactions", { preHandler: [fastify.authenticate] }, transactionController.createTransaction);
    fastify.get("/transactions/:id", { preHandler: [fastify.authenticate] }, transactionController.getTransactionById);
    fastify.get("/transactions/user/:userId", { preHandler: [fastify.authenticate] }, transactionController.getTransactionsByUserId);
    fastify.put("/transactions/:id", { preHandler: [fastify.authenticate] }, transactionController.updateTransaction);
    fastify.delete("/transactions/:id", { preHandler: [fastify.authenticate] }, transactionController.deleteTransaction);
}