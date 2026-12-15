
import { Request, Response } from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      productId,
      name,
      email,
      phone,
      address,
      quantity,
      fcmToken,
    } = req.body;

    if (
      !productId ||
      !name ||
      !email ||
      !phone ||
      !address ||
      quantity === undefined
    ) {
      res.status(400).json({
        success: false,
        message: "All fields are required",
      });
      return;
    }

    if (!mongoose.isValidObjectId(productId)) {
      res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
      return;
    }

    const parsedQuantity = Number(quantity);

    if (
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 1 ||
      parsedQuantity > 99
    ) {
      res.status(400).json({
        success: false,
        message: "Quantity must be between 1 and 99",
      });
      return;
    }

    const product = await Product.findById(productId);

    if (!product) {
      res.status(404).json({
        success: false,
        message: "Product not found",
      });
      return;
    }

    const productPrice = product.price;
    const totalPrice = productPrice * parsedQuantity;

    const order = await Order.create({
      product: product._id,
      productName: product.name,
      productPrice,
      customerName: name,
      email,
      phone,
      address,
      quantity: parsedQuantity,
      totalPrice,
      ...(typeof fcmToken === "string" && fcmToken.trim()
        ? { fcmToken: fcmToken.trim() }
        : {}),
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("Create order error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to place order",
    });
  }
};
