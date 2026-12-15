
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { getProducts, Product } from "../services/productService";
import type { RootStackParamList } from "../navigation/AppNavigator";

type ProductsNavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

const ProductsScreen = () => {
  const navigation = useNavigation<ProductsNavigationProp>();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch {
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text>Loading products...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>All Products</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item._id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("ProductDetails", {
                product: item,
              })
            }
          >
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="cover"
            />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
            <Text style={styles.category}>{item.category}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No products found.</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingTop: 15,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 15,
    marginBottom: 15,
  },
  list: {
    paddingHorizontal: 10,
  },
  card: {
    flex: 1,
    margin: 6,
    padding: 10,
    backgroundColor: "#f8fafc",
    borderRadius: 12,
  },
  image: {
    width: "100%",
    height: 135,
    borderRadius: 8,
    backgroundColor: "#e2e8f0",
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 8,
    color: "#111827",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2563eb",
    marginTop: 5,
  },
  category: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 4,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  empty: {
    textAlign: "center",
    marginTop: 30,
  },
});

export default ProductsScreen;
