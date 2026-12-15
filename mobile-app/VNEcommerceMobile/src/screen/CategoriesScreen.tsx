
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { getCategories } from "../services/productService";
import type { RootStackParamList } from "../navigation/AppNavigator";

type CategoriesNavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

const CategoriesScreen = () => {
  const navigation = useNavigation<CategoriesNavigationProp>();

  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.log("Categories error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Categories</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2563eb" />
      ) : (
        <FlatList
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("CategoryProducts", {
                  category: item,
                })
              }
            >
              <Text style={styles.categoryName}>{item}</Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>No categories found.</Text>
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
    marginBottom: 20,
    color: "#111827",
  },
  card: {
    padding: 18,
    marginBottom: 12,
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
  },
  empty: {
    textAlign: "center",
    marginTop: 25,
    color: "#64748b",
  },
});

export default CategoriesScreen;
