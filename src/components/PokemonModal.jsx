import React from "react";

export default function PokemonModal({ pokemon, onClose }) {
  if (!pokemon) return null;

  return (
    <div
      className="absolute z-50 pointer-events-auto top-0 left-1/2 transform -translate-x-1/2 mt-2"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-2xl transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with close button */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 flex justify-between items-center rounded-t-2xl">
          <h2 className="text-3xl font-bold capitalize">{pokemon.name}</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 text-3xl font-bold w-10 h-10 flex items-center justify-center rounded-full transition"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pokemon Image */}
         <div className="flex justify-center items-center bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-6">
            <img
                src={
                pokemon.sprites?.other?.["official-artwork"]?.front_default ||
                pokemon.sprites?.front_default
                }
                alt={pokemon.name}
                className="w-64 h-64 object-contain drop-shadow-xl"
            />
            </div>

             {/* Stats */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-700">Stats</h3>
            <div className="space-y-2">
              {pokemon.stats?.map((stat) => (
                <div key={stat.stat.name}>
                  <div className="flex justify-between mb-1">
                    <span className="capitalize text-gray-600 text-sm">
                      {stat.stat.name.replace("-", " ")}
                    </span>
                    <span className="font-semibold text-sm">{stat.base_stat}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((stat.base_stat / 255) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Types */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-700">Types</h3>
            <div className="flex gap-2">
              {pokemon.types?.map((type) => (
                <span
                  key={type.type.name}
                  className={`px-4 py-1.5 rounded-full text-white font-semibold capitalize text-sm ${getTypeColor(
                    type.type.name
                  )}`}
                >
                  {type.type.name}
                </span>
              ))}
            </div>
          </div>

          {/* Basic Info Grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-blue-50 p-3 rounded-lg text-center">
              <p className="text-gray-600 text-xs mb-1">Height</p>
              <p className="text-xl font-bold text-blue-600">{pokemon.height / 10} m</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg text-center">
              <p className="text-gray-600 text-xs mb-1">Weight</p>
              <p className="text-xl font-bold text-purple-600">{pokemon.weight / 10} kg</p>
            </div>
          </div>


          {/* Abilities */}
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2 text-gray-700">Abilities</h3>
            <div className="flex flex-wrap gap-2">
              {pokemon.abilities?.map((ability) => (
                <span
                  key={ability.ability.name}
                  className="px-3 py-1.5 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full text-gray-700 capitalize text-sm font-medium"
                >
                  {ability.ability.name.replace("-", " ")}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function for type colors
function getTypeColor(type) {
  const colors = {
    normal: "bg-gray-400",
    fire: "bg-red-500",
    water: "bg-blue-500",
    electric: "bg-yellow-400",
    grass: "bg-green-500",
    ice: "bg-blue-300",
    fighting: "bg-red-700",
    poison: "bg-purple-500",
    ground: "bg-yellow-600",
    flying: "bg-indigo-400",
    psychic: "bg-pink-500",
    bug: "bg-green-600",
    rock: "bg-yellow-700",
    ghost: "bg-purple-700",
    dragon: "bg-indigo-700",
    dark: "bg-gray-700",
    steel: "bg-gray-500",
    fairy: "bg-pink-300",
  };
  return colors[type] || "bg-gray-400";
}
