import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, ICart } from "../../types/types";

const initialState: ICart = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCartItem: (state, action: PayloadAction<CartItem>) => {
      const item = state.items.find((i) => i.id === action.payload.id);

      if (item) {
        item.qty += 1;
        item.sum += item.price;
      } else {
        state.items.push({
          ...action.payload,
          qty: 1,
          sum: action.payload.price,
        });
      }

      // Update totals
      state.totalItems += 1;
      state.totalPrice += action.payload.price;
    },

    removeCartItem: (state, action: PayloadAction<{ id: string }>) => {
      const item = state.items.find((i) => i.id === action.payload.id);

      if (!item) return;

      if (item.qty > 1) {
        item.qty -= 1;
        item.sum -= item.price;
        state.totalItems -= 1;
        state.totalPrice -= item.price;
      } else {
        state.items = state.items.filter((i) => i.id !== item.id);
        state.totalItems -= 1;
        state.totalPrice -= item.price;
      }
    },

    deleteItemFromCart: (state, action: PayloadAction<{ id: string }>) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (!item) return;

      state.totalItems -= item.qty;
      state.totalPrice -= item.sum;

      state.items = state.items.filter((i) => i.id !== item.id);
    },

    clearCart: (state) => {
      state.items = [];
      state.totalItems = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addCartItem, removeCartItem, deleteItemFromCart, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
