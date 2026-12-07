import { createContext, useContext } from 'react'

export const UIContext = createContext(null)

export function useUIContext() {
    const context = useContext(UIContext)

    if (!context) {
        throw new Error('useUIContext deve ser usado dentro de um UIProvider')
    }

    return context
}