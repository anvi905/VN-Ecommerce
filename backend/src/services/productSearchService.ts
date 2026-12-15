
import elasticClient from "../config/elasticSearch";
import { IProduct } from "../models/Product";

const PRODUCT_INDEX = "products";

export const createProductIndex = async (): Promise<void> => {
  const indexExists = await elasticClient.indices.exists({
    index: PRODUCT_INDEX,
  });

  if (!indexExists) {
    await elasticClient.indices.create({
      index: PRODUCT_INDEX,
      mappings: {
        properties: {
          name: { type: "text" },
          description: { type: "text" },
          category: { type: "keyword" },
          price: { type: "float" },
          image: { type: "keyword", index: false },
          createdAt: { type: "date" },
        },
      },
    });

    console.log("Products index created successfully!");
  }
};

export const indexProduct = async (
  product: IProduct
): Promise<void> => {
  await elasticClient.index({
    index: PRODUCT_INDEX,
    id: product._id.toString(),
    document: {
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      createdAt: product.createdAt,
    },
    refresh: "wait_for",
  });
};


export const syncAllProducts = async (
  products: IProduct[]
): Promise<void> => {
  if (products.length === 0) {
    console.log("No products found to sync.");
    return;
  }

  const operations = products.flatMap((product) => [
    {
      index: {
        _index: PRODUCT_INDEX,
        _id: product._id.toString(),
      },
    },
    {
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      createdAt: product.createdAt,
    },
  ]);

  const response = await elasticClient.bulk({
    operations,
    refresh: true,
  });

  if (response.errors) {
    console.error("Some products failed to sync.");
    throw new Error("Product bulk indexing failed");
  }

  console.log(`${products.length} products synced to Elasticsearch!`);
};

