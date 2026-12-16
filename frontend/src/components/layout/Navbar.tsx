
import Link from "next/link";
import {
  ShoppingBag,
  Heart,
  ArrowRight,
} from "lucide-react";
import NotificationBell from "../common/NotificationBell";

const Navbar = () => {
  console.log("NAVBAR COMPONENT RENDERED");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:px-16">

        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg shadow-blue-700/20 transition group-hover:rotate-[-5deg]">
            <ShoppingBag size={23} />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              VN<span className="text-blue-700">Store.</span>
            </h1>
            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
              Shop Your Lifestyle
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-10 lg:flex">
          <Link
            href="/"
            className="text-sm font-semibold text-blue-700 transition hover:text-blue-800"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
          >
            Products
          </Link>

          <Link
            href="/categories"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
          >
            Categories
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 sm:gap-5">

          <NotificationBell />

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-red-50 hover:text-red-500"
          >
            <Heart size={21} />
          </Link>

          <div className="hidden h-8 w-px bg-slate-200 sm:block" />

          <Link
            href="/login"
            className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
          >
            Register
            <ArrowRight size={16} />
          </Link>

        </div>
      </nav>
    </header>
  );
};

export default Navbar;
