import { FlatList, StyleSheet, Text, View } from "react-native";
import React from "react";
import AppSaveView from "../../components/views/AppSaveView";
import EmptyCart from "./EmptyCart";
import CartItem from "../../components/cart/CartItem";
import TotalsView from "../../components/cart/TotalsView";
import { products } from "../../data/products";
import { sharedPaddingHorizontal } from "../../styles/sharedStyles";
import AppButton from "../../components/buttons/AppButton";
import { useNavigation } from "@react-navigation/native";
import AppHeader from "../../components/Header/Header";
import { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../../types/types";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import {
  addCartItem,
  deleteItemFromCart,
  removeCartItem,
} from "../../store/reducers/cartSlice";
import { shippingFees, taxes } from "../../constants/constants";

const CartScreen = () => {
  const navigation = useNavigation<StackNavigationProp<AuthStackParamList>>();
  const { items, totalItems, totalPrice } = useSelector(
    (state: RootState) => state.cart
  );

  const orderTotal = totalPrice + shippingFees + taxes
  
  const dispatch = useDispatch();
  const addItem = (item: any) => {
    dispatch(addCartItem(item));
  };
  const removeItem = (id: any) => {
    dispatch(removeCartItem(id));
  };


  return (
    <AppSaveView>
      <AppHeader />
      {/* <EmptyCart /> */}
      <View style={{ paddingHorizontal: sharedPaddingHorizontal, flex: 1 }}>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id!}
          renderItem={({ item }) => {
            if (!item.id) {
              // Optionally, skip rendering if id is missing
              return null;
            }
            return (
              <CartItem
                key={item.id}
                id={item.id}
                title={item.title ?? ""}
                price={item.sum ?? 0}
                imageURL={item.imageURL ?? ""}
                qty={item.qty ?? 1}
                onDeletePress={() => dispatch(deleteItemFromCart(item))}
                onIncreasePress={() => addItem(item)}
                onReducePress={() => removeItem(item!)}
              />
            );
          }}
          showsVerticalScrollIndicator={false}
        />

        <TotalsView itemsPrice={totalPrice} orderTotal={orderTotal} />
        <AppButton
          title="Continue"
          onPress={() => navigation.navigate("CheckoutScreen")}
        />
      </View>
    </AppSaveView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({});
