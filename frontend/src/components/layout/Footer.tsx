
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            VN Store
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-6 text-gray-400">
            Discover amazing products and enjoy a smarter online shopping experience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white">
            Quick Links
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>

            <Link href="/products" className="transition hover:text-white">
              Products
            </Link>

            <Link href="/categories" className="transition hover:text-white">
              Categories
            </Link>
          </div>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="font-semibold text-white">
            Customer Support
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm">
            <Link href="/contact" className="transition hover:text-white">
              Contact Us
            </Link>

            <Link href="/help" className="transition hover:text-white">
              Help Center
            </Link>

            <Link href="/orders" className="transition hover:text-white">
              Track Order
            </Link>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 px-6 py-5 text-center text-sm text-gray-500">
        © 2026 VN Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
