import React from 'react'
import Navbar from './Navbar'
import { albumsData, songsData } from '../assets/assets'
import AlbumItem from './AlbumItem'
import SongItem from './SongItem'
import { useContext } from 'react'
import { PlayerContext } from './PlayerContext'

const DisplayHome = () => {
  const { searchQuery } = useContext(PlayerContext)

  if (searchQuery && searchQuery.trim() !== '') {
    const q = (searchQuery || '').toLowerCase()
    const results = songsData.filter((s) => {
      return (
        s.name.toLowerCase().includes(q) ||
        (s.artists || []).join(' ').toLowerCase().includes(q)
      )
    })

    return (
      <>
        <Navbar />
        <div className="p-6">
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Search Results</h2>
            <div className="p-6">
              <div>
                {searchQuery === '' ? (
                  <p className="text-gray-400">Type to search songs and artists.</p>
                ) : results.length === 0 ? (
                  <p className="text-gray-400">No results for "{searchQuery}"</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.map((song) => (
                      <SongItem key={song.id} {...song} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="p-6">
        {/* Featured Charts */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Featured Charts</h2>
            <button className="text-gray-400 hover:text-white text-sm font-medium">
              Show all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {albumsData.map((album) => (
              <AlbumItem key={album.id} {...album} />
            ))}
          </div>
        </section>

        {/* Today's Biggest Hits */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Today's Biggest Hits</h2>
            <button className="text-gray-400 hover:text-white text-sm font-medium">
              Show all
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {songsData.slice(0, 10).map((song) => (
              <SongItem key={song.id} {...song} />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

export default DisplayHome