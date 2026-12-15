import { Request, Response } from "express";
import Product from "../models/Product.js";
import uploadImage from "../services/cloudinaryService.js";
import elasticClient from "../config/elasticSearch.js";

// Create a new product
export const createProduct = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { name, description, price, category } = req.body;

    if (!name || !description || !price || !category) {
      res.status(400).json({
        success: false,
        message: "All fields are required",
      });
      return;
    }

    if (!req.file) {
      res.status(400).json({
        success: false,
        message: "Product image is required",
      });
      return;
    }

    const parsedPrice = Number(price);

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      res.status(400).json({
        success: false,
        message: "Price must be a positive number",
      });
      return;
    }

    const uploadedImage = await uploadImage(req.file);

    const product = await Product.create({
      name,
      description,
      price: parsedPrice,
      category,
      image: uploadedImage.url,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Create product error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create product",
    });
  }
};

// Get all products
export const getProducts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

// search product using elasticClient

interface ProductSearchDocument {
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  createdAt: string;
}

export const searchProducts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const query = req.query.q?.toString().trim();

    if (!query) {
      res.status(400).json({
        success: false,
        message: "Search query is required",
      });
      return;
    }

    const result = await elasticClient.search<ProductSearchDocument>({
      index: "products",
      query: {
        multi_match: {
          query,
          fields: ["name^3", "description", "category^2"],
          fuzziness: "AUTO",
        },
      },
    });

    const products = result.hits.hits.map((hit) => ({
      id: hit._id,
      ...hit._source,
    }));

    res.status(200).json({
      success: true,
      total: result.hits.total,
      products,
    });
  } catch (error) {
    console.error("Product Search Error:", error);

    res.status(500).json({
      success: false,
      message: "Product search failed",
    });
  }
};

