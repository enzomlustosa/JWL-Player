import { PlayerContext } from './PlayerContext'
import usePlayer from '../../../hooks/usePlayer'

function PlayerProvider({ children }) {
    const player = usePlayer()

    return (
        <PlayerContext.Provider value={player}>
            {children}
        </PlayerContext.Provider>
    )
}

export default PlayerProvider