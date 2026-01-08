import api from "./axios";

// 🔹 Get pokemon list (name + url)
export const getPokemonList = async (limit = 20, offset = 0) => {
  try {
    const res = await api.get("/pokemon", {
      params: { limit, offset },
    });
    return res.data.results;
  } catch (err) {
    console.error("getPokemonList error", err);
    return [];
  }
};

// 🔹 Get pokemon full detail
export const getPokemonDetails = async (nameOrId) => {
  try {
    const res = await api.get(`/pokemon/${nameOrId}`);
    return res.data;
  } catch (err) {
    console.error("getPokemonDetails error", err);
    return null;
  }
};
