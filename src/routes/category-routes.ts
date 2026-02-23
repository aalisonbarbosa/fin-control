import { FastifyInstance } from "fastify";
import { categoryController } from "../controllers/category-controller";

export const categoryRoutes = (fastify: FastifyInstance)=> {
    fastify.get("/categories/:userId", categoryController.getCategoriesByUserId);
    fastify.post("/categories", categoryController.createCategory);
    fastify.delete("/categories/:id", categoryController.deleteCategory);
    fastify.put("/categories", categoryController.updateCategory);
}