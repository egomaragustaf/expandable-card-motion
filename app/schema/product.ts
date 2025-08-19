import z from "zod";

export const productListSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  discountPercentage: z.number(),
  rating: z.number(),
  stock: z.number(),
  category: z.string(),
  thumbnail: z.string(),
  images: z.array(z.string()),
});

export const productSchema = z.object({
  products: z.array(productListSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});

export type ProductList = z.infer<typeof productListSchema>;

export type Product = z.infer<typeof productSchema>;
