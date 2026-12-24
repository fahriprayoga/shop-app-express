import z from "zod";

const body = z.object({
  name: z.string().trim().min(1, "Name is required"),
  category: z.string().trim().min(1, "Category is required"),
  price: z.number().int().positive(),
  stock: z.number().int().min(0),
});
const params = z.object({ id: z.uuid("Invalid product id") });

const createProductSchema = z.object({ body });
const updateProductSchema = z.object({ body: body.partial(), params });
const productIdSchema = z.object({ params });

export { createProductSchema, updateProductSchema, productIdSchema };
