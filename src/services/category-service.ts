import { prisma } from "../lib/prisma";

interface ICategory {
  name: string;
  color: string;
  userId: string;
}

export const categoryService = {
  async createCategory(data: ICategory) {
    await prisma.category.create({
      data: {
        name: data.name,
        color: data.color,
        userId: data.userId,
      },
    });
  },

  async getCategoriesByUserId(userId: string) {
    const categories = await prisma.category.findMany({
      where: {
        userId,
      },
    });
    return categories;
  },

  async deleteCategory(id: string) {
    await prisma.category.delete({
      where: {
        id,
      },
    });
  },

  async updateCategory(id: string, color: string) {
    await prisma.category.update({
      where: {
        id,
      },
      data: {
        color,
      },
    });
  },
};
