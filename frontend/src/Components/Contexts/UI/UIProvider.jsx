import React from 'react'
import { UIContext } from './UIContext'
import ELSD from '../../../scripts/ELSD'

function UIProvider({ children }) {
    const [showAddContent, setShowAddContent] = React.useState(false)
    const [showAccountModal, setShowAccountModal] = React.useState(false)
    const [userName, setUserName] = React.useState(() => ELSD.read('userName', 'Usuário') || 'Usuário')

    return (
        <UIContext.Provider value={{
            showAddContent,
            setShowAddContent,
            showAccountModal,
            setShowAccountModal,
            userName,
            setUserName,
        }}>
            {children}
        </UIContext.Provider>
    )
}

export default UIProvider
