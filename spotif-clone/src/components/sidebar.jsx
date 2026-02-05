import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Sidebar = () => {
  const navigate = useNavigate()

  const menuItems = [
    { icon: assets.home_icon, label: 'Home', onClick: () => navigate('/') },
    ,
   
  ]

  return (
    <div className="flex flex-col w-64 h-full p-6 bg-black">
      {/* Logo */}
      <div className="mb-8">
        <img 
          src={assets.spotify_logo} 
          alt="Spotify" 
          className="w-auto h-7"
        />
      </div>

      {/* Main Menu */}
      <nav className="mb-7">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={item.onClick}
            className="flex items-center w-full gap-3 p-2 text-gray-300 transition-colors rounded-lg hover:text-white hover:bg-black/70"
          >
            <img src={item.icon} alt={item.label} className="w-6 h-6" />
            <span className="font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Your Library Section */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img src={assets.stack_icon} onClick={() => navigate('/library')} alt="Library" className="w-8 h-8" />
            <h2 className="text-xl font-bold text-white">Your Library</h2>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-black/70">
              <img src={assets.plus_icon} alt="Add" className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full hover:bg-black/70">
              <img src={assets.arrow_icon} alt="More" className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Create Playlist Card */}
        <div className="p-4 mb-3 bg-black rounded-xl">
          <h3 className="mb-2 text-lg font-bold text-white">Create your first playlist</h3>
          <p className="mb- text-sm text-gray-400">It's easy, we'll help you</p>
          <button className="px-4 py-2 font-semibold text-black transition-transform bg-white rounded-full hover:scale-105">
            Create playlist
          </button>
        </div>

        {/* Podcasts Card */}
        <div className="p-5 bg-black rounded-xl">
          <h3 className="mb-2 text-lg font-bold text-white">Let's find some podcasts</h3>
          <p className="mb-4 text-sm text-gray-400">We'll keep you updated on new episodes</p>
          <button className="px-4 py-2 font-semibold text-black transition-transform bg-white rounded-full hover:scale-105">
            Browse podcasts
          </button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar