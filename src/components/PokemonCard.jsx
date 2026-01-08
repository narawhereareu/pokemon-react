export default function PokemonCard({
  pokemon,
  onClick,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <div className="relative bg-white rounded-xl shadow hover:shadow-lg transition p-4 text-center">
      
      {/* ⭐ Favorite button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(pokemon);
        }}
        className="absolute top-2 right-2 text-xl"
      >
        {isFavorite ? "⭐" : "☆"}
      </button>

      {/* <button
  onClick={(e) => {
    e.stopPropagation();
    onCompare(pokemon);
  }}
  disabled={isCompared && compareList.length === 2}
  className={`text-xs px-3 py-1 rounded-full font-semibold
    ${isCompared ? "bg-red-500 text-white" : "bg-gray-200"}
  `}
>
  {isCompared ? "Remove" : "Compare"}
</button> */}


      <div onClick={onClick} className="cursor-pointer">
        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
          className="w-24 h-24 mx-auto mb-2"
        />
        <h3 className="capitalize font-semibold">{pokemon.name}</h3>
      </div>
    </div>
  );
}
