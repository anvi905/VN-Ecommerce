
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="w-full bg-slate-950">
      <div className="relative mx-auto grid min-h-[560px] max-w-[1600px] items-center gap-10 overflow-hidden px-6 py-16 sm:px-10 lg:grid-cols-2 lg:px-20">

        {/* Background Decoration */}
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/20 blur-[120px]" />

        {/* Left Content */}
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-300">
            <Sparkles size={16} />
            Your Everyday Shopping Destination
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.15] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Shop Smarter.
            <span className="mt-2 block text-blue-400">
              Live Better.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
            Discover amazing products across electronics, fashion,
            accessories and more. Everything you love, all in one place.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#products"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Explore Products
              <ArrowRight size={19} />
            </Link>

            <Link
              href="#categories"
              className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Browse Categories
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-7">
            <div>
              <p className="text-2xl font-bold text-white">Easy</p>
              <p className="mt-1 text-sm text-slate-400">Shopping Experience</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Wide</p>
              <p className="mt-1 text-sm text-slate-400">Product Collection</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Smart</p>
              <p className="mt-1 text-sm text-slate-400">Product Discovery</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative z-10 mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-[40px] bg-blue-500/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-slate-800 p-3 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85"
              alt="Modern shopping store"
              className="h-[350px] w-full rounded-[22px] object-cover sm:h-[430px]"
            />

            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/20 bg-white/90 p-5 shadow-xl backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                Discover More
              </p>
              <p className="mt-1 text-xl font-bold text-slate-900">
                Find Your Favorites
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Explore products made for your lifestyle.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
