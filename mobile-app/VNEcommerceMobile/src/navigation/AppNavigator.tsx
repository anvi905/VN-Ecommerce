
import React from "react";
import { View, Text, StyleSheet } from "react-native";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";



import { Product } from "../services/productService";
import HomeScreen from "../screen/HomeScreen";
import ProductsScreen from "../screen/ProductsScreen";
import CategoriesScreen from "../screen/CategoriesScreen";
import ProductDetailsScreen from "../screen/ProductDetailsScreen";
import CategoryProductsScreen from "../screen/CategoryProductsScreen"
import OrderScreen from "../screen/OrderScreen"
export type RootStackParamList = {
  MainTabs: undefined;
  CategoryProducts: {
    category: string;
  };
  ProductDetails: {
    product: Product;
  };
  Order: {
    product: Product;
  };
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

const CartScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>My Cart</Text>
  </View>
);

const ProfileScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>My Profile</Text>
  </View>
);

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#64748b",
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Products" component={ProductsScreen} />
      <Tab.Screen name="Categories" component={CategoriesScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="CategoryProducts"
        component={CategoryProductsScreen}
        options={{ title: "Category Products" }}
      />

      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ title: "Product Details" }}
      />

      <Stack.Screen
        name="Order"
        component={OrderScreen}
        options={{ title: "Place Order" }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
});

export default AppNavigator;
