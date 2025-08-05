import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/home/HomeScreen";
import CartScreen from "../screens/cart/CartScreen";
import ProfileScreen from "../screens/settings/ProfileScreen";
import App from "../../App";
import { AppColors } from "../styles/colors";
import { Ionicons } from "@expo/vector-icons"; // Ensure you have the correct icon library installed
const Tabs = createBottomTabNavigator();

const BottomTabs = () => {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: AppColors.primary }}>
      <Tabs.Screen options={{
        tabBarLabel: "Home",
        tabBarIcon: ({ color , size}) => <Ionicons name="home" size={size} color={color} />,
      }} name="Home" component={HomeScreen} />
      <Tabs.Screen options={{
        tabBarLabel: "Cart",
        tabBarIcon: ({ color , size}) => <Ionicons name="cart" size={size} color={color} />,
      }} name="Cart" component={CartScreen} />
      <Tabs.Screen options={{
        tabBarLabel: "Profile",
        tabBarIcon: ({ color , size}) => <Ionicons name="person" size={size} color={color} />,
      }} name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({});
