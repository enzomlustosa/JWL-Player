
import React from 'react'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'

function Cursor() {

    const [cursorScale] = React.useState(12)
    const { currentSongData } = usePlayerContext()

    React.useEffect(() => {
        const cursor = document.querySelector('.jwl-custom-cursor')
        if (!cursor) return
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e
            cursor.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
        }
        document.addEventListener('mousemove', handleMouseMove)
        return () => {
            document.removeEventListener('mousemove', handleMouseMove)
        }
    }, [])

    return (

        <div
            className="jwl-custom-cursor fixed top-0 left-0 mix-blend-lighten blur-3xl opacity-25 bg-p_0 rounded-full pointer-events-none z-[9999] transition-transform duration-500 ease-out"
            style={{
                width: `${2 * cursorScale * 0.25}rem`,
                height: `${2 * cursorScale * 0.25}rem`,
                marginLeft: `${-cursorScale * 0.25}rem`,
                marginTop: `${-cursorScale * 0.25}rem`,
                backgroundColor: currentSongData?.accentColor || currentSongData?.bgColor
            }}
            />
    )
}

export default Cursor
