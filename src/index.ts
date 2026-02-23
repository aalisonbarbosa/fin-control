import Fastify from "fastify";
import auth from "./plugins/auth";
import { authRoutes } from "./routes/auth-routes";
import { transactionRoutes } from "./routes/transaction-routes";
import { categoryRoutes } from "./routes/category-routes";

const fastify = Fastify({
  logger: true,
});

fastify.register(auth);
fastify.register(authRoutes);
fastify.register(transactionRoutes);
fastify.register(categoryRoutes);

fastify.listen({ port: 3000 }).then(() => {
  console.log("Server is running on http://localhost:3000");
});
