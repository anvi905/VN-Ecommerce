
import { Heart, ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const router = useRouter();

  const handleOrder = (): void => {
    router.push(`/orders/${product._id}`);
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-slate-50 p-5">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 shadow-sm">
          {product.category}
        </span>

        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition hover:bg-red-50 hover:text-red-500"
        >
          <Heart size={19} />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5">
        <h3 className="truncate text-lg font-bold text-slate-900 transition group-hover:text-blue-700">
          {product.name}
        </h3>

        <p className="mt-2 min-h-10 line-clamp-2 text-sm leading-5 text-slate-500">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs text-slate-400">Price</p>
            <p className="mt-1 text-xl font-bold text-slate-900">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOrder}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            <ShoppingCart size={17} />
            Order Now
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
