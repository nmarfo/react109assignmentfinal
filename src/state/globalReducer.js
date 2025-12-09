// src/state/globalReducer.js

export const initialState = {
  cart: [],
  user: { id: 85, name: "Nana" },
};

export default function globalReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const prod = action.payload;
      const existing = state.cart.find((p) => p._id === prod._id);

      let updatedCart;
      if (existing) {
        updatedCart = state.cart.map((p) =>
          p._id === prod._id
            ? { ...p, quantity: p.quantity + prod.quantity }
            : p
        );
      } else {
        updatedCart = [...state.cart, prod];
      }

      return { ...state, cart: updatedCart };
    }

    case "REMOVE_FROM_CART": {
      const id = action.payload;
      const updatedCart = state.cart.filter((p) => p._id !== id);
      return { ...state, cart: updatedCart };
    }

    case "CLEAR_CART":
      return { ...state, cart: [] };

    case "SET_USER":
      return { ...state, user: action.payload };

    default:
      return state;
  }
}
