import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { PlayerContext } from './PlayerContext'

const Navbar = () => {
  const navigate = useNavigate()
  const { searchQuery, setSearchQuery, searchInputRef } = useContext(PlayerContext)

  const categories = ['All', 'Music', 'Podcasts']

  return (
    <div className="sticky top-0 z-10 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
      <div className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-black/70 rounded-full hover:bg-black/70 transition-colors"
          >
            <img src={assets.arrow_left} alt="Back" className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate(1)}
            className="p-2 bg-black/70 rounded-full hover:bg-black/70 transition-colors"
          >
            <img src={assets.arrow_right} alt="Forward" className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:inline-flex items-center gap-2 bg-white text-black font-semibold px-6 py-2 rounded-full hover:scale-105 transition-transform">
            <span>Explore Premium</span>
          </button>
          <button className="bg-black/70 text-white font-medium px-4 py-2 rounded-full hover:bg-black transition-colors border border-gray-700">
            Install App
          </button>
          <button className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors">
            <span className="font-bold text-white">D</span>
          </button>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="mb-4">
          <input
            ref={searchInputRef}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search songs, artists..."
            className="w-full p-3 rounded bg-black text-white border border-gray-800"
          />
        </div>
        <div className="flex gap-2">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                category === 'All'
                  ? 'bg-white text-black hover:bg-gray-200'
                    : 'bg-black text-white hover:bg-black/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Navbar