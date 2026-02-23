import { FastifyInstance } from "fastify";
import { authController } from "../controllers/auth-controller";

export const authRoutes = async (fastify: FastifyInstance) => {
    fastify.post("/register", authController.register);
    fastify.post("/login", authController.login);
}