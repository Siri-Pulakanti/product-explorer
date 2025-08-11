import React, { createContext, useState } from "react";

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (product) => {
    setFavorites((prev) => [...prev, product]);
  };
  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const isFav = prev.some((item) => item.id === product.id);
      return isFav
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];
    });
  };
  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
