import { StyleSheet, Text, View } from "react-native";
import React from "react";
import AppSaveView from "../../components/views/AppSaveView";
import AppHeader from "../../components/Header/Header";
import ProductCard from "../../components/cards/ProductCard";
import { products } from "../../data/products";
import { FlatList } from "react-native-gesture-handler";
import { s } from "react-native-size-matters";
import { useDispatch } from "react-redux";
import { addCartItem } from "../../store/reducers/cartSlice";
const HomeScreen = () => {
  const dispatch = useDispatch();
  return (
    <AppSaveView>
      <AppHeader />

        <FlatList
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          data={products}
          renderItem={({ item }) => (
            <ProductCard
              onPress={() => dispatch(addCartItem(item))}
              title={item.title}
              price={item.price.toString()}
              imageURL={item.imageURL}
            />
          )}
          contentContainerStyle={{ paddingHorizontal: s(10) }}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ justifyContent: "space-between", marginBottom: s(10) }}
        />
    </AppSaveView>
  );
};
export default HomeScreen;

const styles = StyleSheet.create({});
