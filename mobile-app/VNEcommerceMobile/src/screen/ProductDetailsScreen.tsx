
import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { Product } from "../services/productService";
import type { RootStackParamList } from "../navigation/AppNavigator";

type ProductDetailsRouteParams = {
  ProductDetails: {
    product: Product;
  };
};

type ProductDetailsNavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

const ProductDetailsScreen = () => {
  const route =
    useRoute<RouteProp<ProductDetailsRouteParams, "ProductDetails">>();

  const navigation = useNavigation<ProductDetailsNavigationProp>();

  const { product } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.price}>₹{product.price}</Text>

        <Text style={styles.category}>
          Category: {product.category}
        </Text>

        <Text style={styles.sectionTitle}>Description</Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("Order", {
              product: product,
            })
          }
        >
          <Text style={styles.buttonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  image: {
    width: "100%",
    height: 300,
    backgroundColor: "#f8fafc",
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#111827",
  },
  price: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2563eb",
    marginTop: 12,
  },
  category: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
  },
  description: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 23,
    marginTop: 8,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ProductDetailsScreen;
