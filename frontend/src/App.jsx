import React from 'react'
import { Route, Routes } from 'react-router-dom'

import { Sidebar } from './Components/Sidebar'
import { FancyVisualizer, PlayerBar } from './Components/Player'
import { Popup } from './Components/Misc'
import DisplayRoute from './Components/Display/DisplayRoute'
import Landing from './Components/Landing/Landing'
import Login from './Components/Auth/Login'
import Register from './Components/Auth/Register'
import Cursor from './Components/Misc/Cursor'
import ContentAdd from './Components/Content/ContentAdd'
import PlaylistEditModal from './Components/Content/PlaylistEditModal'
import AlbumDetailModal from './Components/Content/AlbumDetailModal'
import TrackEditModal from './Components/Content/TrackEditModal'
import AccountModal from './Components/Account/AccountModal'
import Settings from './Components/Settings/Settings'
import NotFoundPage from './Components/Display/NotFoundPage'

import PrivateRoute from './Components/Auth/PrivateRoute'


import PlayerProvider from './Components/Contexts/Player/PlayerProvider'
import UIProvider from './Components/Contexts/UI/UIProvider'

import { usePlayerContext } from './Components/Contexts/Player/PlayerContext'

// import { ContextMenu } from './Components/Context/ContextMenu'

function GlobalAudio() {
    const { currentSongData, audioRef } = usePlayerContext()
    return (
        <audio
            ref={audioRef}
            crossOrigin="anonymous"
            preload="metadata"
            src={currentSongData?.file || undefined}
        />
    )
}

function PlayerApp() {
    const [moreInfoPopup, setMoreInfoPopup] = React.useState(false)

    const { hasLoadedLibrary, loadingLibrary, libraryError, refreshLibrary } = usePlayerContext()

    React.useEffect(() => {
        if (!hasLoadedLibrary && !loadingLibrary && !libraryError && localStorage.getItem('token')) {
            refreshLibrary()
        }
    }, [hasLoadedLibrary, loadingLibrary, libraryError, refreshLibrary])

    return (
        <>
            <div className="">
                <ContentAdd className="" />
                <PlaylistEditModal />
                <AlbumDetailModal />
                <TrackEditModal />
                <AccountModal />
                <Cursor />
                <div className="bg-p_03">
                    <Popup
                        moreInfoPopup={moreInfoPopup}
                        setMoreInfoPopup={setMoreInfoPopup}
                    />
                    <div className="h-screen bg-black glass-p_03">
                        <FancyVisualizer />
                        <div className="h-[90%] flex">
                            <Sidebar
                                moreInfoPopup={moreInfoPopup}
                                setMoreInfoPopup={setMoreInfoPopup}
                            />
                            <DisplayRoute />
                        </div>
                        <PlayerBar />
                    </div>
                </div>
            </div>
        </>
    )
}

function App() {
    return (
        <UIProvider>
            <PlayerProvider>
                <GlobalAudio />
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/settings" element={
                        <PrivateRoute>
                            <Settings />
                        </PrivateRoute>
                    } />

                    <Route path="/app/*" element={
                        <PrivateRoute>
                            <PlayerApp />
                        </PrivateRoute>
                    } />

                    <Route path="*" element={<NotFoundPage backTo="/" />} />

                </Routes>
            </PlayerProvider>
        </UIProvider>
    )
}

export default App
