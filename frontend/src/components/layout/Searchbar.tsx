
"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";

const SearchBar = () => {
    const router = useRouter();
  const [search, setSearch] = useState<string>("");

 const handleSearch = (): void => {
  if (!search.trim()) return;

  router.push(`/products?search=${encodeURIComponent(search.trim())}`);
};
  return (
    <section className="w-full bg-white px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl">

        <div className="mb-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[3px] text-blue-700">
            Find What You Love
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            What are you looking for?
          </h2>
        </div>

        <div className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-200/60 transition duration-300 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Search size={22} />
          </div>

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") handleSearch();
            }}
            placeholder="Search mobiles, fashion, accessories..."
            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 sm:text-base"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={18} />
            </button>
          )}

          <button
            type="button"
            onClick={handleSearch}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-800 sm:px-7"
          >
            <Search size={17} />
            <span className="hidden sm:inline">Search</span>
          </button>

        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          Discover products across all categories
        </p>

      </div>
    </section>
  );
};

export default SearchBar;
