import { createContext, useContext } from 'react'

export const PlayerContext = createContext(null)

export function usePlayerContext() {
    const context = useContext(PlayerContext)

    if (!context) {
        throw new Error('usePlayerContext deve ser usado dentro de um PlayerProvider')
    }

    return context
}