import React from 'react'

export default function SearchBar({ value, onChange }) {
  return (
    <div>
       <input
      type="text"
      placeholder="Search Pokémon..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full mb-4 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    </div>
  )
}
