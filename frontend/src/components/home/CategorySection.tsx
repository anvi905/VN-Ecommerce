
import Link from "next/link";
import {
  Laptop,
  Shirt,
  House,
  Headphones,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    name: "Electronics",
    description: "Latest gadgets & devices",
    slug: "electronics",
    icon: Laptop,
    color: "bg-blue-50 text-blue-700",
    number: "01",
  },
  {
    name: "Fashion",
    description: "Style your everyday look",
    slug: "fashion",
    icon: Shirt,
    color: "bg-pink-50 text-pink-700",
    number: "02",
  },
  {
    name: "Home & Living",
    description: "Make your space beautiful",
    slug: "home-living",
    icon: House,
    color: "bg-amber-50 text-amber-700",
    number: "03",
  },
  {
    name: "Accessories",
    description: "Complete your lifestyle",
    slug: "accessories",
    icon: Headphones,
    color: "bg-purple-50 text-purple-700",
    number: "04",
  },
];

const CategorySection = () => {
  return (
    <section
      id="categories"
      className="w-full bg-white px-6 py-20 sm:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-blue-700">
              Explore Collection
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Shop by Category
            </h2>

            <p className="mt-3 max-w-lg text-base leading-7 text-slate-500">
              Find exactly what you need from our carefully
              organized product collections.
            </p>
          </div>

          <span className="text-sm font-semibold text-slate-400">
            04 Categories
          </span>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${category.color} transition duration-300 group-hover:scale-110`}>
                    <Icon size={30} strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-semibold text-slate-300">
                    {category.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold text-slate-900 transition group-hover:text-blue-700">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  {category.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-sm font-semibold text-slate-700">
                    Explore Collection
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-700"
                  />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CategorySection;
