import React, { useContext, useState } from 'react'
import { PlayerContext } from './PlayerContext'

const Player = () => {
  const {
    track,
    seekBar,
    seekBg,
    playStatus,
    play,
    pause,
    time,
    previous,
    next,
    seekSong,
  } = useContext(PlayerContext)
  
  const [volume, setVolume] = useState(80)

  const formatTime = (timeObj) => {
    const minute = String(timeObj.minute || 0).padStart(2, '0')
    const second = String(timeObj.second || 0).padStart(2, '0')
    return `${minute}:${second}`
  }

  const handleVolumeChange = (e) => {
    const newVolume = parseInt(e.target.value)
    setVolume(newVolume)
    // In a real app, you would set audio volume here
  }

  if (!track) return null

  return (
    <div className="flex items-center justify-between h-20 px-6 bg-black border-t border-gray-800">
      {/* Left Section - Song Info */}
      <div className="flex items-center w-1/4 min-w-0 gap-4">
        <img
          src={track.image}
          alt={track.name}
          className="rounded w-14 h-14"
        />
        <div className="min-w-0">
          <h4 className="font-medium text-white truncate">{track.name}</h4>
          <p className="text-sm text-gray-400 truncate">
            {track.artists?.join(', ')}
          </p>
        </div>
        <button className="ml-2 text-gray-400 hover:text-white">
          ♡
        </button>
      </div>

      {/* Center Section - Player Controls */}
      <div className="w-2/4 max-w-2xl">
        <div className="flex items-center justify-center gap-6 mb-2">
          <button className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 3h-2v18h2V3zm12.293 9.293l-6-6L12 7.586 16.414 12 12 16.414l1.293 1.293 6-6a1 1 0 000-1.414z" />
            </svg>
          </button>
          
          <button onClick={previous} className="text-gray-100 hover:text-white">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6l-8.5 6z" />
            </svg>
          </button>

          <button
            onClick={playStatus ? pause : play}
            className="flex items-center justify-center w-10 h-10 transition-transform bg-white rounded-full hover:scale-105"
          >
            {playStatus ? (
              <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 ml-1 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button onClick={next} className="text-gray-100 hover:text-white">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>

          <button className="text-gray-100 hover:text-white">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 7l10 10M7 17L17 7" />
            </svg>
          </button>
        </div>

          <div className="flex items-center gap-4">
          <span className="w-10 text-xs text-right text-gray-100">
            {formatTime(time.currentTime)}
          </span>
          <div
            ref={seekBg}
            onClick={seekSong}
            className="flex-1 h-1 rounded-full cursor-pointer bg-white group"
          >
            <div
              ref={seekBar}
              className="relative h-full bg-green-500 rounded-full"
              style={{ width: `${(time.currentTime.minute * 60 + time.currentTime.second) / ((time.totalTime.minute * 60 + time.totalTime.second) || 1) * 100}%` }}
            >
              <div className="absolute w-3 h-3 bg-white rounded-full -right-1.5 -top-1 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
          <span className="w-10 text-xs text-gray-400">
            {formatTime(time.totalTime)}
          </span>
        </div>
      </div>

      {/* Right Section - Volume and Controls */}
      <div className="flex items-center justify-end w-1/4 gap-4">
        <button className="text-gray-400 hover:text-white">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
          </svg>
        </button>
        
        <div className="flex items-center w-32 gap-2">
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full h-1 bg-black/40 rounded-full appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />
        </div>
      </div>
    </div>
  )
}

export default Player