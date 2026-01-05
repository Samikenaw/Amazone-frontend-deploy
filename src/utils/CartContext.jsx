import React, { createContext, useReducer, useContext, useEffect } from "react";
import { cartReducer } from "./cartReducer"; // make sure cartReducer exists

// Create the context
const CartContext = createContext();

// Load initial cart from localStorage if it exists
const initialState = JSON.parse(localStorage.getItem("cart")) || [];

// Provider component
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  // Persist cart in localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to access cart in any component
export const useCart = () => useContext(CartContext);
