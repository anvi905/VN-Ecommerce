
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, PackageSearch } from "lucide-react";
import ProductCard from "@/src/components/products/ProductCard";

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

const normalizeCategory = (category: string): string => {
  return category
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

const categoryNames: Record<string, string> = {
  electronics: "Electronics",
  fashion: "Fashion",
  "home-living": "Home & Living",
  accessories: "Accessories",
};

export default function CategoryProductsPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const categoryName = categoryNames[slug];

  useEffect(() => {
    const fetchProducts = async (): Promise<void> => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data: ProductApiResponse = await response.json();

        if (!data.success) {
          throw new Error("Unable to load products");
        }

        const filteredProducts = data.products.filter(
          (product) =>
            normalizeCategory(product.category) === slug
        );

        setProducts(filteredProducts);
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

    if (categoryName) {
      fetchProducts();
    } else {
      setLoading(false);
    }
  }, [slug, categoryName]);

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Category Header */}
      <section className="bg-slate-950 px-6 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-6 flex items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>

            <ArrowRight size={14} />

            <Link href="/categories" className="hover:text-white">
              Categories
            </Link>

            <ArrowRight size={14} />

            <span className="text-blue-400">
              {categoryName || "Category"}
            </span>
          </div>

          <p className="text-sm font-bold uppercase tracking-[3px] text-blue-400">
            Explore Collection
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            {categoryName || "Category Not Found"}
          </h1>

          <p className="mt-4 text-base text-slate-400">
            Explore our {categoryName || "selected"} collection
            and discover your favorites.
          </p>

        </div>
      </section>

      {/* Products Section */}
      <section className="px-6 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              {categoryName} Products
            </h2>

            {!loading && !error && categoryName && (
              <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                {products.length} Products
              </span>
            )}
          </div>

          {!categoryName && (
            <p className="py-16 text-center text-lg text-slate-500">
              Category not found.
            </p>
          )}

          {categoryName && loading && (
            <p className="py-16 text-center text-slate-500">
              Loading products...
            </p>
          )}

          {categoryName && !loading && error && (
            <p className="py-16 text-center text-red-600">
              {error}
            </p>
          )}

          {categoryName && !loading && !error && products.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <PackageSearch
                size={45}
                className="mx-auto text-slate-400"
              />

              <h3 className="mt-4 text-xl font-bold text-slate-800">
                No Products Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                No products are available in this category yet.
              </p>

              <Link
                href="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
              >
                Browse All Products
                <ArrowRight size={17} />
              </Link>
            </div>
          )}

          {categoryName && !loading && !error && products.length > 0 && (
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

    </main>
  );
}
