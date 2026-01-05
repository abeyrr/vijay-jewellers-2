import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  material: text("material").notNull(), // 'Gold', 'Silver', 'One Gram Gold', '92.5 Silver'
  category: text("category").notNull(), // 'Necklace', 'Earrings', 'Ring', 'Bangle'
  imageUrl: text("image_url").notNull(),
  additionalImages: text("additional_images").array(),
});

export const insertProductSchema = createInsertSchema(products).omit({ id: true });

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
