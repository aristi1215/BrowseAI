import { Router } from "express";
import { Product } from "../models/product.model.js";
import { createProductSchema } from "../schemas/product.schema.js";

export const productsRouter = Router();

productsRouter.get("/", async (_req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

productsRouter.post("/", async (req, res) => {
  const parsed = createProductSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const product = await Product.create(parsed.data);
  res.status(201).json(product);
});
