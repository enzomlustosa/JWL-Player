import React from 'react'

import { Sidebar } from './Components/Sidebar'
import { FancyVisualizer, PlayerBar } from './Components/Player'
import { Popup } from './Components/Misc'
import { Display } from './Components/Display'
import Landing from './Components/Landing/Landing'
import { Route, Routes } from 'react-router-dom'

import usePlayer from './hooks/usePlayer'
// import { ContextMenu } from './Components/Context'

const PlaceholderPage = ({ title }) => (
  <main className="min-h-screen bg-bg_0 p-8 text-white">
    <h1 className="text-3xl">{title}</h1>
    <p className="mt-2">This page is coming soon.</p>
  </main>
)

const PlayerApp = () => {
  const [moreInfoPopup, setMoreInfoPopup] = React.useState(false)

  const {
    isPlaying, setIsPlaying,
    isFancyOpen, setFancy,
    inShuffle, setInShuffle,
    isLooping, setIsLooping,
    volume, setVolume,
    progress, setProgress,
    currentSongIndex, setCurrentSongIndex,
    currentSongData, setCurrentSongData,
    audioRef,
    changeSong,
  } = usePlayer()

  return (
    <div className="bg-black">
      <Popup
        moreInfoPopup={moreInfoPopup}
        setMoreInfoPopup={setMoreInfoPopup}
      />

      <audio ref={audioRef} src={currentSongData.file} />
      <div className="h-screen glass-p_03">
        <FancyVisualizer
          progress={progress}
          setProgress={setProgress}
          changeSong={changeSong}
          currentSongData={currentSongData}
          setCurrentSongData={setCurrentSongData}
          currentSongIndex={currentSongIndex}
          setCurrentSongIndex={setCurrentSongIndex}
          isFancyOpen={isFancyOpen}
          setFancy={setFancy}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          audioRef={audioRef}
        />
        <div className="h-[90%] flex">
          <Sidebar
            changeSong={changeSong}
            moreInfoPopup={moreInfoPopup}
            setMoreInfoPopup={setMoreInfoPopup}
          />
          <Display
            currentSongData={currentSongData}
            setCurrentSongData={setCurrentSongData}
            currentSongIndex={currentSongIndex}
            setCurrentSongIndex={setCurrentSongIndex}
          />
        </div>
        <PlayerBar
          progress={progress}
          setProgress={setProgress}
          changeSong={changeSong}
          currentSongData={currentSongData}
          setCurrentSongData={setCurrentSongData}
          currentSongIndex={currentSongIndex}
          setCurrentSongIndex={setCurrentSongIndex}
          isFancyOpen={isFancyOpen}
          setFancy={setFancy}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          audioRef={audioRef}
          isLooping={isLooping}
          setIsLooping={setIsLooping}
          inShuffle={inShuffle}
          setInShuffle={setInShuffle}
          volume={volume}
          setVolume={setVolume}
        />
      </div>
    </div>
  )
}

const App = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<PlaceholderPage title="Login" />} />
    <Route path="/register" element={<PlaceholderPage title="Register" />} />
    <Route path="/app/*" element={<PlayerApp />} />
  </Routes>
)

export default App
