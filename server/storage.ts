import { db } from "./db";
import { products, type Product, type InsertProduct } from "@shared/schema";
import { eq, ilike, and } from "drizzle-orm";

export interface IStorage {
  getProducts(material?: string, category?: string): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(material?: string, category?: string): Promise<Product[]> {
    const conditions = [];
    if (material) conditions.push(eq(products.material, material));
    if (category) conditions.push(eq(products.category, category));

    if (conditions.length > 0) {
      return await db.select().from(products).where(and(...conditions));
    }
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }
}

export const storage = new DatabaseStorage();
