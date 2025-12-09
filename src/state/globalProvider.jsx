// src/state/globalProvider.jsx
import { useReducer } from "react";
import GlobalContext from "./globalContext";
import globalReducer, { initialState } from "./globalReducer";

function GlobalProvider({ children }) {
  const [state, dispatch] = useReducer(globalReducer, initialState);

  // ACTIONS
  function addProductToCart(prod) {
    dispatch({ type: "ADD_TO_CART", payload: prod });
  }

  function clearCart() {
    dispatch({ type: "CLEAR_CART" });
  }

  function removeProductFromCart(productId) {
    dispatch({ type: "REMOVE_FROM_CART", payload: productId });
  }

  function setUser(user) {
    dispatch({ type: "SET_USER", payload: user });
  }

  return (
    <GlobalContext.Provider
      value={{
        cart: state.cart,
        user: state.user,
        addProductToCart,
        clearCart,
        removeProductFromCart,
        setUser,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalProvider;
