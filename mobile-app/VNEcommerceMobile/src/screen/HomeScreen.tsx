
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { getProducts, Product } from "../services/productService";

const HomeScreen = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data.slice(0, 6));
      } catch (error) {
        console.log("Home products error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to VN E-Commerce</Text>
      <Text style={styles.subheading}>
        Discover our latest products
      </Text>

      <Text style={styles.sectionTitle}>Latest Products</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          numColumns={2}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.image }}
                style={styles.image}
                resizeMode="cover"
              />
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
            </View>
          )}
          ListEmptyComponent={
            <Text>No products available.</Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 15,
  },
  heading: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#111827",
  },
  subheading: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 12,
  },
  list: {
    paddingBottom: 20,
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
    height: 130,
    borderRadius: 8,
    backgroundColor: "#e2e8f0",
  },
  name: {
    fontSize: 14,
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
});

export default HomeScreen;
