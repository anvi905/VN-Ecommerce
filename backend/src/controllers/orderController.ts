
import { Request, Response } from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { sendNotification } from "../services/notificationService.js";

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

    // Validate required fields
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

    // Validate product ID
    if (!mongoose.isValidObjectId(productId)) {
      res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
      return;
    }

    // Validate quantity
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

    // Find product
    const product = await Product.findById(productId);

    if (!product) {
      res.status(404).json({
        success: false,
        message: "Product not found",
      });
      return;
    }

    // Calculate price
    const productPrice = product.price;
    const totalPrice = productPrice * parsedQuantity;

    // Save order in MongoDB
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

    // Send FCM notification
    let notificationSent = false;
debugger;
    if (order.fcmToken) {
      try {
        await sendNotification({
          token: order.fcmToken,
          title: "Order Placed Successfully!",
          body: `Your order for ${order.productName} has been placed successfully.`,
          orderId: order._id.toString(),
        });

        notificationSent = true;

        console.log("FCM notification sent:", order._id.toString());
      } catch (notificationError) {
        console.error(
          "FCM notification failed:",
          notificationError
        );
      }
    } else {
      console.log("FCM token not provided for this order.");
    }

    // Send response
    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      notificationSent,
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
