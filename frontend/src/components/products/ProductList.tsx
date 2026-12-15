
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, PackageSearch } from "lucide-react";
import ProductCard from "./ProductCard";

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

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("search")?.trim() || "";

  useEffect(() => {
    const fetchProducts = async (): Promise<void> => {
      try {
        setLoading(true);
        setError("");

        const apiUrl = searchQuery
          ? `http://localhost:5000/api/products/search?q=${encodeURIComponent(searchQuery)}`
          : "http://localhost:5000/api/products";

        const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data: ProductApiResponse = await response.json();

        if (!data.success) {
          throw new Error("Unable to load products");
        }

        setProducts(data.products);
      } catch (error) {
        console.error("Fetch products error:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery]);

  return (
    <section
      id="products"
      className="w-full bg-slate-50 px-6 py-20 sm:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-blue-700">
              {searchQuery ? "Search Results" : "Our Collection"}
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {searchQuery
                ? `Results for "${searchQuery}"`
                : "Explore Our Products"}
            </h2>

            <p className="mt-3 text-base text-slate-500">
              {searchQuery
                ? "Products matching your search."
                : "Discover products selected for your everyday needs."}
            </p>
          </div>

          {!loading && !error && products.length > 0 && (
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
              <span className="rounded-full bg-blue-100 px-4 py-2 text-blue-700">
                {products.length} Products
              </span>

              <ArrowRight size={18} />
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="h-64 rounded-xl bg-slate-100" />
                <div className="mt-5 h-5 w-3/4 rounded bg-slate-100" />
                <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                <div className="mt-5 h-10 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-white px-6 py-16 text-center">
            <p className="text-lg font-semibold text-red-600">
              Unable to load products
            </p>
            <p className="mt-2 text-sm text-slate-500">
              {error}
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <PackageSearch
              size={45}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-4 text-xl font-bold text-slate-800">
              {searchQuery
                ? "No Matching Products Found"
                : "No Products Found"}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {searchQuery
                ? "Try searching with a different keyword."
                : "New products will appear here soon."}
            </p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default ProductList;
