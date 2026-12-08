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
import AccountModal from './Components/Account/AccountModal'
import Settings from './Components/Settings/Settings'

import PrivateRoute from './Components/Auth/PrivateRoute'


import PlayerProvider from './Components/Contexts/Player/PlayerProvider'
import UIProvider from './Components/Contexts/UI/UIProvider'

import { usePlayerContext } from './Components/Contexts/Player/PlayerContext'

// import { ContextMenu } from './Components/Context/ContextMenu'

function PlayerApp() {
    const [moreInfoPopup, setMoreInfoPopup] = React.useState(false)

    const { currentSongData, audioRef } = usePlayerContext()

    return (
        <>
            <div className="">
                <ContentAdd className="" />
                <AccountModal />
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
                    <UIProvider>
                        <PlayerProvider>
                            <PlayerApp />
                        </PlayerProvider>
                    </UIProvider>
                </PrivateRoute>
            } />

        </Routes>
    )
}

export default App
