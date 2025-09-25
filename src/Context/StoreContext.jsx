import React, { createContext, useContext } from "react";
import { products } from "../data/products";
const StoreContext = createContext();
export const useStore = () => useContext(StoreContext);
export const StoreProvider = ({ children }) => {
  return (
    <StoreContext.Provider value={{ food_list: products }}>
      {children}
    </StoreContext.Provider>
  );
};
