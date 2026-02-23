import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { categoryService } from "../services/category-service";

const categorySchema = z.object({
  name: z.string().min(1, "Name is required"),
  color: z.string().min(1, "Color is required"),
  userId: z.string().uuid("Invalid user ID"),
});

const updateCategorySchema = z.object({
  color: z.string().min(1, "Color is required"),
  id: z.string().uuid("Invalid category ID"),
});

export const categoryController = {
  async getCategoriesByUserId(
    req: FastifyRequest<{ Params: { userId: string } }>,
    reply: FastifyReply,
  ) {
    const userId = req.params.userId;
    try {
      const categories = await categoryService.getCategoriesByUserId(userId);
      
      return reply.status(200).send(categories);
    } catch (error) {
      return reply.status(500).send({
        error: "Failed to retrieve categories",
      });
    }
  },

  async createCategory(req: FastifyRequest, reply: FastifyReply) {
    const parseResult = categorySchema.safeParse(req.body);

    if (!parseResult.success) {
      return reply.status(400).send({
        error: "Validation failed",
      });
    }

    const data = parseResult.data;

    try {
      await categoryService.createCategory(data);

      return reply.status(201).send({
        message: "Category created successfully",
      });
    } catch (error) {
      return reply.status(500).send({
        error: "Failed to create category",
      });
    }
  },

  async deleteCategory(
    req: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply,
  ) {
    const id = req.params.id;

    try {
      await categoryService.deleteCategory(id);

      return reply.status(200).send({
        message: "Category deleted successfully",
      });
    } catch (error) {
      return reply.status(500).send({
        error: "Failed to delete category",
      });
    }
  },

  async updateCategory(req: FastifyRequest, reply: FastifyReply) {
    const parseResult = updateCategorySchema.safeParse(req.body);

    if (!parseResult.success) {
      return reply.status(400).send({
        error: "Validation failed",
      });
    }

    const { id, color } = parseResult.data;

    try {
      await categoryService.updateCategory(id, color);

      return reply.status(200).send({
        message: "Category updated successfully",
      });
    } catch (err) {
      return reply.status(500).send({
        error: "Failed to update category",
      });
    }
  },
};
