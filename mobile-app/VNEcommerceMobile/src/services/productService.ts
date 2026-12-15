
export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

interface ProductsResponse {
  success: boolean;
  count: number;
  products: Product[];
}

const API_URL = "http://10.0.2.2:5000/api";

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: ProductsResponse = await response.json();

  return data.products;
};

export const getCategories = async (): Promise<string[]> => {
  const products = await getProducts();

  const categories = products.map((product) => product.category);

  return [...new Set(categories)];
};
