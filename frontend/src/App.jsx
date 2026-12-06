import React from 'react'
import { Route, Routes } from 'react-router-dom'

import { Sidebar } from './Components/Sidebar'
import { FancyVisualizer, PlayerBar } from './Components/Player'
import { Popup } from './Components/Misc'
import { Display } from './Components/Display'
import Landing from './Components/Landing/Landing'
import Login from './Components/Auth/Login'
import Register from './Components/Auth/Register'
import Cursor from './Components/Misc/Cursor'

import PrivateRoute from './Components/Auth/PrivateRoute'

import { PlayerProvider } from './Components/Contexts/PlayerProvider'
import { usePlayerContext } from './Components/Contexts/PlayerContext'

// import { ContextMenu } from './Components/Context/ContextMenu'

const PlayerApp = () => {
  const [moreInfoPopup, setMoreInfoPopup] = React.useState(false)

  const { currentSongData, audioRef } = usePlayerContext()

  return (
    <div className="">
      <Cursor />

      <div className="bg-p_03">
        <Popup
          moreInfoPopup={moreInfoPopup}
          setMoreInfoPopup={setMoreInfoPopup}
        />

        <audio ref={audioRef} src={currentSongData?.file || undefined} />
        <div className="h-screen bg-black glass-p_03">
          <FancyVisualizer />
          <div className="h-[90%] flex">
            <Sidebar
              moreInfoPopup={moreInfoPopup}
              setMoreInfoPopup={setMoreInfoPopup}
            />
            <Display />
          </div>
          <PlayerBar />
        </div>
      </div>
    </div>
  )
}

const App = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    <Route path="/app/*" element={
      <PrivateRoute>
        <PlayerProvider>
          <PlayerApp />
        </PlayerProvider>
      </PrivateRoute>
    } />

  </Routes>
)

export default App
