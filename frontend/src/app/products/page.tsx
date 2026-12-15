
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import ProductList from "@/src/components/products/ProductList";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Page Header */}
      <section className="bg-slate-950 px-6 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-[1440px]">

          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <ArrowRight size={14} />
            <span className="text-blue-400">Products</span>
          </div>

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-blue-400">
                Explore Our Collection
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                All Products
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">
                Discover our complete collection of products.
                Find something perfect for your lifestyle.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4">
              <ShoppingBag size={25} className="text-blue-400" />

              <div>
                <p className="text-sm font-semibold text-white">
                  Our Collection
                </p>
                <p className="text-xs text-slate-400">
                  Explore and discover
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Products */}
      <ProductList />

    </main>
  );
}
