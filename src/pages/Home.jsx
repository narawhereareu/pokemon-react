import React, { useEffect, useState } from "react";
import { getPokemonDetails, getPokemonList } from "../api/Pokemon";
import PokemonCard from "../components/PokemonCard";
import PokemonModal from "../components/PokemonModal";
import SearchBar from "../components/SearchBar";
import TypeFilter from "../components/TypeFilter";
import useFavorites from "../hook/useFavorites";
import { useRef } from "react";


export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const loadMoreRef = useRef(null);
  
  const LIMIT = 20;

  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadPokemons = async () => {
  if (loadingMore || !hasMore) return;

  try {
    setLoadingMore(true);

    const list = await getPokemonList(LIMIT, offset);

    if (list.length === 0) {
      setHasMore(false);
      return;
    }

    const detailed = await Promise.all(
      list.map((p) => getPokemonDetails(p.name))
    );

    setPokemons((prev) => [...prev, ...detailed]);
    setOffset((prev) => prev + LIMIT);
  } catch (err) {
    console.error("Failed to load Pokémon", err);
  } finally {
    setLoadingMore(false);
    setLoading(false); // ✅ สำคัญมาก
  }
};


useEffect(() => {
  if (!loadMoreRef.current) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        loadPokemons();
      }
    },
    { threshold: 1 }
  );

  observer.observe(loadMoreRef.current);

  return () => observer.disconnect();
}, [loadPokemons]);



  // 🔍 Search + 🧪 Type filter
const filteredPokemons = pokemons.filter((p) => {
  const matchName = p.name.includes(search.toLowerCase());
  const matchType =
    typeFilter === "all" ||
    p.types.some((t) => t.type.name === typeFilter);
  const matchFavorite =
    !showFavorites || isFavorite(p.id);

  return matchName && matchType && matchFavorite;
});


  const handleCardClick = (pokemon) => {
    setSelectedPokemon(pokemon);
  };

  const closeModal = () => {
    setSelectedPokemon(null);
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* 🔍 Search */}
      <SearchBar value={search} onChange={setSearch} />

      {/* 🧪 Type filter */}
      <TypeFilter value={typeFilter} onChange={setTypeFilter} />

      <h1 className="text-2xl font-bold mb-4">Pokémon List</h1>

      {/* ⏳ Loading */}
      {loading && (
        <p className="text-center text-gray-500 mt-8">
          Loading Pokémon...
        </p>
      )}

      {/* 📦 Pokemon Grid */}
      {!loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredPokemons.length === 0 && (
            <p className="col-span-full text-center text-gray-500">
              No Pokémon found
            </p>
          )}

         {filteredPokemons.map((pokemon) => (
        <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onClick={() => handleCardClick(pokemon)}
            isFavorite={isFavorite(pokemon.id)}
            onToggleFavorite={toggleFavorite}
        />
        ))}
        </div>
      )}

      {/* 🪟 Modal */}
      {selectedPokemon && (
        <PokemonModal
          pokemon={selectedPokemon}
          onClose={closeModal}
        />
      )}

      {/* {hasMore && (
      <div className="flex justify-center mt-6">
        <button
          onClick={loadPokemons}
          disabled={loadingMore}
          className="px-6 py-2 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 disabled:opacity-50"
        >
          {loadingMore ? "Loading..." : "Load More"}
        </button>
      </div>
    )} */}
    {hasMore && (
      <div
        ref={loadMoreRef}
        className="h-10 flex items-center justify-center"
      >
        {loadingMore && (
          <span className="text-gray-500 text-sm">
            Loading more Pokémon...
          </span>
        )}
      </div>
    )}


    </div>
  );
}
