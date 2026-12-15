
import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import elasticClient from "./config/elasticSearch.js";
import {
  createProductIndex,
  syncAllProducts,
} from "./services/productSearchService.js";
import Product from "./models/Product.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

// Product Routes
app.use("/api/products", productRoutes);

// Order Routes
app.use("/api/orders", orderRoutes);

// Elasticsearch Test Route
app.get("/api/test-elasticsearch", async (req, res) => {
  try {
    const response = await elasticClient.info();

    res.status(200).json({
      success: true,
      message: "Elasticsearch connected successfully!",
      cluster: response.name,
      version: response.version.number,
    });
  } catch (error) {
    console.error("Elasticsearch Error:", error);

    res.status(500).json({
      success: false,
      message: "Elasticsearch connection failed",
    });
  }
});


// Start Server
const startServer = async (): Promise<void> => {
  await connectDB();

  try {
    await createProductIndex();

    const products = await Product.find();

    await syncAllProducts(products);

    console.log("All products synced with Elasticsearch!");
  } catch (error) {
    console.error("Elasticsearch product sync failed:", error);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
