export default function CompareModal({ pokemons, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-5xl">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Pokémon Comparison
        </h2>

        <div className="grid grid-cols-2 gap-6">
          {pokemons.map((p) => (
            <div key={p.id} className="text-center">
              <img src={p.sprites.front_default} className="mx-auto w-32" />
              <h3 className="text-xl font-bold capitalize">{p.name}</h3>

              {p.stats.map((s) => (
                <div key={s.stat.name} className="text-left mt-2">
                  <div className="flex justify-between text-sm">
                    <span>{s.stat.name}</span>
                    <span>{s.base_stat}</span>
                  </div>
                  <div className="bg-gray-200 h-2 rounded">
                    <div
                      className="bg-blue-500 h-2 rounded"
                      style={{ width: `${(s.base_stat / 200) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2 rounded-xl bg-gray-800 text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}
