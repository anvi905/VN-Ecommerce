
import Link from "next/link";
import {
  Laptop,
  Shirt,
  House,
  Headphones,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

const categories = [
  {
    name: "Electronics",
    description: "Discover the latest gadgets, smartphones, laptops and electronic devices.",
    slug: "electronics",
    icon: Laptop,
    number: "01",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Fashion",
    description: "Explore stylish clothing, fashion trends and everyday essentials.",
    slug: "fashion",
    icon: Shirt,
    number: "02",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Home & Living",
    description: "Make your home beautiful with useful and stylish products.",
    slug: "home-living",
    icon: House,
    number: "03",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Accessories",
    description: "Find accessories that complete your everyday lifestyle.",
    slug: "accessories",
    icon: Headphones,
    number: "04",
    color: "bg-purple-100 text-purple-700",
  },
];

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header */}
      <section className="bg-slate-950 px-6 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-6 flex items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ArrowRight size={14} />
            <span className="text-blue-400">Categories</span>
          </div>

          <p className="text-sm font-bold uppercase tracking-[3px] text-blue-400">
            Explore Our Collections
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Shop by Category
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-slate-400">
            Explore our collections and discover products
            that match your needs and lifestyle.
          </p>

        </div>
      </section>

      {/* Categories */}
      <section className="px-6 py-16 sm:px-10 lg:px-20">
        <div className="mx-auto max-w-[1440px]">

          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[3px] text-blue-700">
              All Collections
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Browse Categories
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Choose a category to explore its products.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${category.color} transition group-hover:scale-110`}>
                      <Icon size={30} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-bold text-slate-300">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-slate-900 group-hover:text-blue-700">
                    {category.name}
                  </h3>

                  <p className="mt-3 min-h-16 text-sm leading-6 text-slate-500">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-sm font-semibold text-slate-700">
                      Explore Products
                    </span>

                    <ArrowRight
                      size={19}
                      className="text-slate-400 transition group-hover:translate-x-2 group-hover:text-blue-700"
                    />
                  </div>
                </Link>
              );
            })}

          </div>

          {/* Bottom Banner */}
          <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl bg-blue-700 px-8 py-10 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-4">
              <ShoppingBag size={35} className="text-white" />

              <div>
                <h3 className="text-xl font-bold text-white">
                  Find Your Next Favorite
                </h3>
                <p className="mt-1 text-sm text-blue-100">
                  Explore our complete product collection.
                </p>
              </div>
            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
