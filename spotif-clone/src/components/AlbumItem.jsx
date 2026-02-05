import React from 'react'
import { useNavigate } from 'react-router-dom'

const AlbumItem = ({ id, image, name, desc }) => {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/album/${id}`)}
      className="group bg-black/50 rounded-lg p-4 hover:bg-black/70 transition-all duration-300 cursor-pointer"
    >
      <div className="relative mb-4">
        <img
          src={image}
          alt={name}
          className="w-full aspect-square rounded-lg shadow-lg group-hover:scale-[1.02] transition-transform"
        />
        <button className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all shadow-lg flex items-center justify-center">
          <span className="text-black font-bold text-xl">▶</span>
        </button>
      </div>
      <h3 className="text-white font-bold text-lg truncate">{name}</h3>
      <p className="text-gray-400 text-sm mt-1 line-clamp-2">{desc}</p>
    </div>
  )
}

export default AlbumItem