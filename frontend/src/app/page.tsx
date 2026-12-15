import CategorySection from "../components/home/CategorySection";
import HeroSection from "../components/home/HeroSection";
import SearchBar from "../components/layout/Searchbar";
import ProductList from "../components/products/ProductList";


export default function Home() {
  return (
    <>
      <div className="bg-gray-50 py-8">
        <SearchBar />
      </div>

      <HeroSection />

      <CategorySection />

      <ProductList />
    </>
  );
}
