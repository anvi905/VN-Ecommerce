
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import OrderForm from "@/src/components/orders/OrderForm";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

interface ProductApiResponse {
  success: boolean;
  count: number;
  products: Product[];
}

export default function OrderPage() {
  const params = useParams<{ productId: string }>();
  const productId = params.productId;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchProduct = async (): Promise<void> => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const data: ProductApiResponse = await response.json();

        if (!data.success) {
          throw new Error("Unable to load product");
        }

        const selectedProduct = data.products.find(
          (item) => item._id === productId
        );

        if (!selectedProduct) {
          throw new Error("Product not found");
        }

        setProduct(selectedProduct);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 sm:px-10 lg:px-20">

      <div className="mx-auto max-w-[1200px]">

        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-[3px] text-blue-700">
            VN Store
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Complete Your Order
          </h1>

          <p className="mt-3 text-slate-500">
            Enter your delivery details and place your order.
          </p>
        </div>

        {loading && (
          <div className="rounded-2xl bg-white p-12 text-center">
            <p className="text-slate-500">Loading product details...</p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white p-12 text-center">
            <ShoppingBag
              size={40}
              className="mx-auto text-red-400"
            />

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Unable to Load Product
            </h2>

            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>

            <Link
              href="/products"
              className="mt-6 inline-block rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Browse Products
            </Link>
          </div>
        )}

        {!loading && !error && product && (
          <OrderForm
            productId={product._id}
            productName={product.name}
            productPrice={product.price}
          />
        )}

      </div>
    </main>
  );
}
