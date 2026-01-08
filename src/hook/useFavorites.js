import { useEffect, useState } from "react";

const STORAGE_KEY = "favorite-pokemons";

export default function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  // load from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    setFavorites(stored);
  }, []);

  // save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (pokemon) => {
    setFavorites((prev) => {
      const exists = prev.some((p) => p.id === pokemon.id);
      if (exists) {
        return prev.filter((p) => p.id !== pokemon.id);
      }
      return [...prev, pokemon];
    });
  };

  const isFavorite = (id) => {
    return favorites.some((p) => p.id === id);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}
