import React, { createContext, useEffect, useRef, useState } from 'react'
import { songsData } from '../assets/assets'

export const PlayerContext = createContext()

const PlayerContextProvider = ({ children }) => {
  const audioRef = useRef(new Audio())
  const seekBar = useRef()
  const seekBg = useRef()

  // Initialize audio source
  const [track, setTrack] = useState(songsData[0])
  const [playStatus, setPlayStatus] = useState(false)
  const [time, setTime] = useState({
    currentTime: { second: 0, minute: 0 },
    totalTime: { second: 0, minute: 0 },
  })
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef(null)

  // Auto-focus search input
  const focusSearch = () => {
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }

  // Initialize audio with first track
  useEffect(() => {
    if (songsData[0] && songsData[0].file) {
      audioRef.current.src = songsData[0].file
    }
  }, [])

  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current
    
    const updateTime = () => {
      if (audio.duration) {
        setTime({
          currentTime: {
            second: Math.floor(audio.currentTime % 60),
            minute: Math.floor(audio.currentTime / 60),
          },
          totalTime: {
            second: Math.floor(audio.duration % 60),
            minute: Math.floor(audio.duration / 60),
          },
        })
        
        // Update seek bar position
        if (seekBar.current && audio.duration) {
          const progress = (audio.currentTime / audio.duration) * 100
          seekBar.current.style.width = `${progress}%`
        }
      }
    }

    const handleLoadedData = () => {
      updateTime()
    }

    const handleTimeUpdate = () => {
      updateTime()
    }

    const handleEnded = () => {
      next()
    }

    const handlePlay = () => {
      setPlayStatus(true)
    }

    const handlePause = () => {
      setPlayStatus(false)
    }

    const handleError = (e) => {
      console.error('Audio error:', e)
      setPlayStatus(false)
    }

    // Add event listeners
    audio.addEventListener('loadeddata', handleLoadedData)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('error', handleError)

    // Cleanup
    return () => {
      audio.removeEventListener('loadeddata', handleLoadedData)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('error', handleError)
    }
  }, [])

  // Play function
  const play = async () => {
    try {
      await audioRef.current.play()
      setPlayStatus(true)
    } catch (error) {
      console.error('Play error:', error)
      setPlayStatus(false)
    }
  }

  // Pause function
  const pause = () => {
    audioRef.current.pause()
    setPlayStatus(false)
  }

  // Play specific track by ID
  const playWithId = async (id) => {
    try {
      const song = songsData.find(s => s.id === id)
      if (!song) {
        console.error('Song not found with id:', id)
        return
      }

      setTrack(song)
      audioRef.current.src = song.file
      audioRef.current.currentTime = 0
      
      await audioRef.current.play()
      setPlayStatus(true)
    } catch (error) {
      console.error('Play with ID error:', error)
      setPlayStatus(false)
    }
  }

  // Previous track
  const previous = () => {
    const currentIndex = songsData.findIndex(s => s.id === track.id)
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : songsData.length - 1
    playWithId(songsData[prevIndex].id)
  }

  // Next track
  const next = () => {
    const currentIndex = songsData.findIndex(s => s.id === track.id)
    const nextIndex = currentIndex < songsData.length - 1 ? currentIndex + 1 : 0
    playWithId(songsData[nextIndex].id)
  }

  // Seek to specific time in song
  const seekSong = (e) => {
    if (seekBg.current && audioRef.current && audioRef.current.duration) {
      const rect = seekBg.current.getBoundingClientRect()
      const clickX = e.clientX - rect.left
      const width = rect.width
      const duration = audioRef.current.duration
      
      const newTime = (clickX / width) * duration
      audioRef.current.currentTime = newTime
    }
  }

  // Format time display (e.g., "2:05")
  const formatTime = (timeObj) => {
    if (!timeObj) return "0:00"
    const minutes = timeObj.minute || 0
    const seconds = timeObj.second || 0
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  // Filter songs based on search query
  const filteredSongs = searchQuery
    ? songsData.filter(song =>
        song.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.desc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : songsData

  // Volume control
  const setVolume = (volume) => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, volume))
    }
  }

  // Get current volume
  const getVolume = () => {
    return audioRef.current ? audioRef.current.volume : 0.7
  }

  // Toggle play/pause
  const togglePlayPause = () => {
    if (playStatus) {
      pause()
    } else {
      play()
    }
  }

  // Context value
  const contextValue = {
    // Refs
    audioRef,
    seekBar,
    seekBg,
    searchInputRef,
    
    // State
    track,
    setTrack,
    playStatus,
    setPlayStatus,
    time,
    setTime,
    searchQuery,
    setSearchQuery,
    
    // Songs data
    songsData,
    filteredSongs,
    
    // Player controls
    play,
    pause,
    togglePlayPause,
    playWithId,
    previous,
    next,
    seekSong,
    
    // Search
    focusSearch,
    
    // Time formatting
    formatTime,
    
    // Volume
    setVolume,
    getVolume,
    
    // Additional helpers
    currentTimeFormatted: formatTime(time.currentTime),
    totalTimeFormatted: formatTime(time.totalTime),
    progress: audioRef.current.duration 
      ? (audioRef.current.currentTime / audioRef.current.duration) * 100 
      : 0,
  }

  return (
    <PlayerContext.Provider value={contextValue}>
      {children}
    </PlayerContext.Provider>
  )
}

export default PlayerContextProvider