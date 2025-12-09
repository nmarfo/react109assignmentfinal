// src/state/globalContext.js
import { createContext } from "react";

const GlobalContext = createContext({
  cart: [],
  user: {},
  addProductToCart: () => {},
  clearCart: () => {},
  removeProductFromCart: () => {},
  setUser: () => {},
});

export default GlobalContext;
