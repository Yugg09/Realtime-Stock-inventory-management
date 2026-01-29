import { NextApiRequest, NextApiResponse } from "next";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const PUBLIC_USER_ID = "000000000000000000000000";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { method } = req;
  const userId = PUBLIC_USER_ID;

  switch (method) {
    case "POST":
      try {
        const { name } = req.body;
        const category = await prisma.category.create({
          data: {
            name,
            userId,
          },
        });
        res.status(201).json(category);
      } catch (error) {
        console.error("Error creating category:", error);
        res.status(500).json({ error: "Failed to create category" });
      }
      break;
    case "GET":
      try {
        const categories = await prisma.category.findMany({
          // Public mode: return all categories (no auth/user filtering)
        });
        res.status(200).json(categories);
      } catch (error) {
        console.error("Error fetching categories, returning empty list:", error);
        // In local/demo mode, if the database is not reachable,
        // fall back to an empty list instead of failing the UI.
        res.status(200).json([]);
      }
      break;
    case "PUT":
      try {
        const { id, name } = req.body;

        if (!id || !name) {
          return res.status(400).json({ error: "ID and name are required" });
        }

        const updatedCategory = await prisma.category.update({
          where: { id },
          data: { name },
        });

        res.status(200).json(updatedCategory);
      } catch (error) {
        console.error("Error updating category:", error);
        res.status(500).json({ error: "Failed to update category" });
      }
      break;
    case "DELETE":
      try {
        const { id } = req.body;
        console.log("Deleting category with ID:", id); // Debug statement

        // Check if the category exists
        const category = await prisma.category.findUnique({
          where: { id },
        });

        if (!category) {
          return res.status(404).json({ error: "Category not found" });
        }

        const deleteResponse = await prisma.category.delete({
          where: { id },
        });

        console.log("Delete response:", deleteResponse); // Debug statement

        res.status(204).end();
      } catch (error) {
        console.error("Error deleting category:", error);
        res.status(500).json({ error: "Failed to delete category" });
      }
      break;
    default:
      res.setHeader("Allow", ["POST", "GET", "PUT", "DELETE"]);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}

export const config = {
  api: {
    externalResolver: true,
  },
};
