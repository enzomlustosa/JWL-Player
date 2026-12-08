import React from 'react'
import { UIContext } from './UIContext'
import ELSD from '../../../scripts/ELSD'

function UIProvider({ children }) {
    const [showAddContent, setShowAddContent] = React.useState(false)
    const [showAccountModal, setShowAccountModal] = React.useState(false)
    const [editingPlaylistId, setEditingPlaylistId] = React.useState(null)
    const [viewingAlbumId, setViewingAlbumId] = React.useState(null)
    const [editingTrackId, setEditingTrackId] = React.useState(null)
    const [userName, setUserName] = React.useState(() => ELSD.read('userName', 'Usuário') || 'Usuário')

    return (
        <UIContext.Provider value={{
            showAddContent,
            setShowAddContent,
            showAccountModal,
            setShowAccountModal,
            editingPlaylistId,
            setEditingPlaylistId,
            viewingAlbumId,
            setViewingAlbumId,
            editingTrackId,
            setEditingTrackId,
            userName,
            setUserName,
        }}>
            {children}
        </UIContext.Provider>
    )
}

export default UIProvider
