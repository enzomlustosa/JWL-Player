import React from 'react'
import { Route, Routes } from 'react-router-dom'

import { Sidebar } from './Components/Sidebar'
import { FancyVisualizer, PlayerBar } from './Components/Player'
import { Popup } from './Components/Misc'
import { Display } from './Components/Display'
import Landing from './Components/Landing/Landing'
import Cursor from './Components/Misc/Cursor'


import { PlayerProvider } from './Components/Contexts/PlayerProvider'
import { usePlayerContext } from './Components/Contexts/PlayerContext'

// import { ContextMenu } from './Components/Context/ContextMenu'

const PlaceholderPage = ({ title }) => (
  <main className="min-h-screen bg-bg_0 p-8 text-white">
    <h1 className="text-3xl">{title}</h1>
    <p className="mt-2">This page is coming soon.</p>
  </main>
)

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

        <audio ref={audioRef} src={currentSongData.file} />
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
    <Route path="/login" element={<PlaceholderPage title="Login" />} />
    <Route path="/register" element={<PlaceholderPage title="Register" />} />

    <Route path="/app/*" element={
      <PlayerProvider>
        <PlayerApp />
      </PlayerProvider>
    } />

  </Routes>
)

export default App
