
"use client";

import { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  ShoppingBag,
} from "lucide-react";
import {
  generateFCMToken,
  listenForForegroundMessages,
} from "@/src/lib/notifications";

interface OrderFormProps {
  productName: string;
  productPrice: number;
  productId: string;
}

interface OrderResponse {
  success: boolean;
  message: string;
}

const OrderForm = ({
  productName,
  productPrice,
  productId,
}: OrderFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    quantity: 1,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const totalPrice = productPrice * formData.quantity;

  useEffect(() => {
    void listenForForegroundMessages();
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "quantity"
          ? Math.min(99, Math.max(1, Number(value)))
          : value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    event.preventDefault();

    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const fcmToken = await generateFCMToken();

      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          quantity: formData.quantity,
          fcmToken,
        }),
      });

      const data: OrderResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order");
      }

      setSuccessMessage("Your order has been placed successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        quantity: 1,
      });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Delivery Information
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Please enter your details to place your order.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {successMessage && (
            <p className="rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
              {successMessage}
            </p>
          )}

          {errorMessage && (
            <p className="rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">
              {errorMessage}
            </p>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <div className="relative">
              <User className="absolute left-4 top-3.5 text-slate-400" size={19} />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-3.5 text-slate-400" size={19} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Mobile Number
              </label>

              <div className="relative">
                <Phone className="absolute left-4 top-3.5 text-slate-400" size={19} />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  pattern="[0-9]{10}"
                  title="Enter a valid 10 digit mobile number"
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Delivery Address
            </label>

            <div className="relative">
              <MapPin className="absolute left-4 top-4 text-slate-400" size={19} />
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your complete delivery address"
                rows={4}
                required
                className="w-full resize-none rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Quantity
            </label>

            <input
              type="number"
              name="quantity"
              min="1"
              max="99"
              value={formData.quantity}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50 sm:w-40"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ShoppingBag size={19} />
            {isSubmitting ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>

      <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Package size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">Order Summary</h3>
            <p className="text-xs text-slate-400">Your selected product</p>
          </div>
        </div>

        <div className="mt-7 border-b border-slate-100 pb-5">
          <p className="text-sm text-slate-500">Product</p>
          <h4 className="mt-1 text-lg font-bold text-slate-900">
            {productName}
          </h4>
        </div>

        <div className="mt-5 space-y-4 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Price</span>
            <span className="font-semibold text-slate-900">
              ₹{productPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Quantity</span>
            <span className="font-semibold text-slate-900">
              {formData.quantity}
            </span>
          </div>

          <div className="flex justify-between border-t border-slate-100 pt-4">
            <span className="font-bold text-slate-900">Total Amount</span>
            <span className="text-xl font-bold text-blue-700">
              ₹{totalPrice.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <p className="mt-6 rounded-xl bg-blue-50 p-4 text-xs leading-5 text-blue-700">
          Your order details will be submitted for processing.
        </p>
      </div>
    </div>
  );
};

export default OrderForm;
