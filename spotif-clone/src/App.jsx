import React, { useContext } from 'react'
import { PlayerContext } from './components/PlayerContext'
import Sidebar from './components/sidebar'
import Display from './components/Display'
import Player from './components/Player'

const App = () => {
  const { audioRef, track } = useContext(PlayerContext)

  return (
    <div className="h-screen bg-black flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <Display />
          </div>
        </div>
      </div>
      <Player />
      <audio ref={audioRef} src={track.url} />
    </div>
  )
}

export default App