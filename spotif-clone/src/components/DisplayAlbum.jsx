import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from './Navbar'
import { albumsData, songsData } from '../assets/assets'
import { PlayerContext } from './PlayerContext'
import { assets } from '../assets/assets'

const DisplayAlbum = () => {
  const { id } = useParams()
  const { playWithId } = useContext(PlayerContext)
  const album = albumsData.find(a => a.id === Number(id)) || albumsData[5] // Default to Happy Favorites
  
  // Filter songs for this album (in your data, songs don't have albumId, so we'll use all songs)
  // OR we can filter by some criteria - for now using all songs
  const albumSongs = songsData // Using all songs since there's no albumId in your data

  // Mock stats based on the image (since this data doesn't exist in your assets)
  
  // Mock favorites data based on your image
  const mockFavorites = [
    { id: 0, name: "Happy favorites", value: 360, timeAgo: "3-days ago", action: "Keep free" },
    { id: 1, name: "Happy chocolate", value: 240, timeAgo: "3-days ago", action: "Send Price" },
    { id: 2, name: "Happy favorites", value: 250, timeAgo: "3-days ago", action: "Send Free" },
    { id: 3, name: "Happy favorites", value: 280, timeAgo: "3-days ago", action: "Send Free" },
    { id: 4, name: "Happy favorites", value: 260, timeAgo: "3-days ago", action: "Send Su" },
    { id: 5, name: "Happy favorites", value: 245, timeAgo: "3-days ago", action: "Send Apple" },
    { id: 6, name: "Happy favorites", value: 278, timeAgo: "3-days ago", action: "Send QAP" },
    { id: 7, name: "Happy favorites", value: 280, timeAgo: "3-days ago", action: "Send Free" },
  ]

  // Calculate total duration
  

  return (
    <>
      <Navbar />

      <div className="min-h-screen text-white p-4 md:p-6">
        
        {/* Main Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-center md:text-5xl md:text-left">
            {album.name}
          </h1>
          <h2 className="mb-4 text-2xl font-semibold text-center md:text-left">
            {album.image && (
              <img
                src={album.image}
                alt={album.name}
                className="mx-auto md:mx-0 w-48 h-48 rounded mb-4"
              />
            )}
          </h2>
          <p className="mb-6 text-center text-gray-400 md:text-left">
            {album.desc}
          </p>
        </div>
        <div className="hidden gap-8 mb-8 md:flex">
          <div className="flex-1 bg-black rounded-xl overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 p-6 font-medium text-gray-400 border-b border-gray-800">
              <div className="col-span-1 text-center">#</div>
              <div className="col-span-5">ITEM</div>
              <div className="col-span-3">TIME</div>
              <div className="col-span-3 text-right">VALUE</div>
            </div>

            {/* Table Rows */}
            {mockFavorites.map((item, index) => {
              const song = albumSongs[Math.min(index, albumSongs.length - 1)]
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-12 gap-4 p-6 hover:bg-black/70 transition-colors border-b border-gray-800/50 last:border-0 cursor-pointer group"
                  onClick={() => playWithId(song?.id || 0)}
                >
                  <div className="col-span-1 font-mono text-center text-gray-400 group-hover:text-white">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  
                  <div className="flex items-center col-span-5 gap-4">
                    <img 
                      src={song?.image || album.image} 
                      alt={item.name}
                      className="object-cover w-10 h-10 rounded"
                    />
                    <div>
                      <p className="font-medium text-white group-hover:text-green-400">{item.name}</p>
                      <p className="flex items-center gap-2 mt-1 text-sm text-gray-400">
                        <img src={assets.stack_icon} alt="action" className="w-3 h-3" />
                        {item.action}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center col-span-3 gap-2 text-gray-300">
                    <img src={assets.clock_icon} alt="time" className="w-4 h-4" />
                    {item.timeAgo}
                  </div>
                  
                  <div className="col-span-3 text-right">
                    <span className="text-xl font-bold text-green-400">
                      {item.value}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

    
      </div>
    </>
  )
}

export default DisplayAlbum