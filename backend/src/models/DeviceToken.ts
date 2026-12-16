
import mongoose, { Document, Schema } from "mongoose";

export interface IDeviceToken extends Document {
  token: string;
  platform: "web" | "android" | "ios";
  email: string;
}

const DeviceTokenSchema = new Schema<IDeviceToken>(
  {
    token: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    platform: {
      type: String,
      enum: ["web", "android", "ios"],
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const DeviceToken = mongoose.model<IDeviceToken>(
  "DeviceToken",
  DeviceTokenSchema
);

export default DeviceToken;
