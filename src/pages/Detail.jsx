import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPokemonDetails } from "../api/Pokemon";

export default function Detail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    getPokemonDetails(name).then(setPokemon);
  }, [name]);

  if (!pokemon) return <p>Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <h2 className="mt-4 font-semibold">Abilities:</h2>
      <ul>
        {pokemon.abilities.map((a) => (
          <li key={a.ability.name} className="capitalize">
            {a.ability.name}
          </li>
        ))}
      </ul>
      <h2 className="mt-4 font-semibold">Types:</h2>
      <ul>
        {pokemon.types.map((t) => (
          <li key={t.type.name} className="capitalize">
            {t.type.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
