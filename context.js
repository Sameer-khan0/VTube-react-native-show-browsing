
import React, { createContext, useState } from 'react';

export const FavoritesContext = createContext();

export default function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (show) => {
    setFavorites((prev) => {
      const exists = prev.find((s) => s.id === show.id);
      return exists
        ? prev.filter((s) => s.id !== show.id)
        : [...prev, show];
    });
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}
