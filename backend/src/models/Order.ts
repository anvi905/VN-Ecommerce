
import mongoose, { Document, Schema, Types } from "mongoose";

export interface IOrder extends Document {
  product: Types.ObjectId;
  productName: string;
  productPrice: number;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  quantity: number;
  totalPrice: number;
  fcmToken?: string;
  status: "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";
}

const OrderSchema = new Schema<IOrder>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    productPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    fcmToken: {
      type: String,
      default: undefined,
    },
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
