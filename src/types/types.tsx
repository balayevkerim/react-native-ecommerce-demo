import { ICartItem } from "../components/cart/CartItem";

// Define your stack param list
export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  Tabs:undefined
  CheckoutScreen: undefined
  // add other routes if needed
};


export type ICart = {
  items: CartItem[],
  totalItems: number,
  totalPrice: number
}

export type CartItem ={
  id:string,
  title: string;
  price:  number;
  imageURL: string;
  qty: number;
  sum:number
}