import { configureStore } from "@reduxjs/toolkit";
import cartSlice from './reducers/cartSlice';
export const store = configureStore({
  reducer: {
    // Add your reducers here
    cart: cartSlice
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({
      serializableCheck: false, // Disable serializable check if needed
    }),
});

export type RootState = ReturnType<typeof store.getState>;