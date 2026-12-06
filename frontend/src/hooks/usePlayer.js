import React from 'react'
// import { images } from '../assets/js/assets'
import ELSD from '../scripts/ELSD'
import spinningIconFrames from '../scripts/spinningIconFrames'


const usePlayer = () => {
    const audioRef = React.useRef(null)
    const [songs, setSongs] = React.useState([])
    const [albums, setAlbums] = React.useState([])
    const [isPlaying, setIsPlaying] = React.useState(false)
    const [isFancyOpen, setFancy] = React.useState(false)
    const [inShuffle, setInShuffle] = React.useState(false)
    const [isLooping, setIsLooping] = React.useState(false)
    const [volume, setVolume] = React.useState(50)
    const [progress, setProgress] = React.useState(ELSD.read("lastProgress", 0))
    const [currentSongIndex, setCurrentSongIndex] = React.useState(ELSD.read("lastSongIndex", 0))
    const [currentSongData, setCurrentSongData] = React.useState(null)

    React.useEffect(() => {
        const audio = audioRef.current
        if (!audio) return
        audio.volume = volume / 200
    }, [volume])

    // Spinning Icon
    React.useEffect(() => {

        let i = 0;
        let timeout;
        const favicon = document.querySelector("link[rel='icon']");
        if (!isPlaying) {
            favicon.href = spinningIconFrames[i];
            return;
        }

        function contar() {
            favicon.href = spinningIconFrames[i];
            i++;
            if (i >= spinningIconFrames.length) {
                i = 0;
            }
            timeout = setTimeout(contar, 70);
        }

        contar();
        return () => {
            clearTimeout(timeout);
        };

    }, [isPlaying]);

    React.useEffect(() => {
        const audio = audioRef.current
        if (!audio || !currentSongData?.file) return
        if (isPlaying) {
            audio.play().catch(() => { })
        } else {
            audio.pause()
        }
    }, [isPlaying, currentSongData?.file])

    const changeSong = React.useCallback((nextIndex) => {
        if (nextIndex < 0) {
            return
        }
        if (!songs[nextIndex]) {
            setIsPlaying(false)
            setProgress(0)
            return
        }
        setCurrentSongIndex(nextIndex)
        setCurrentSongData(songs[nextIndex])

        setProgress(0)
        setIsPlaying(true)
        ELSD.write("lastSongIndex", nextIndex)
        ELSD.write("lastProgress", 0, false)
    }, [songs])

    React.useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        const handleEnded = () => {
            if (songs.length === 0) return

            if (isLooping || (inShuffle && songs.length === 1)) {
                audio.currentTime = 0
                setProgress(0)
                ELSD.write("lastProgress", 0, false)
                audio.play().catch((error) => {
                    setIsPlaying(false)
                    console.error("Could not replay the current song.", error)
                })
                return
            }

            if (inShuffle) {
                const randomIndex = Math.floor(Math.random() * (songs.length - 1))
                changeSong(randomIndex >= currentSongIndex ? randomIndex + 1 : randomIndex)
                return
            }

            changeSong(currentSongIndex + 1)
        }

        audio.addEventListener('ended', handleEnded)
        return () => audio.removeEventListener('ended', handleEnded)
    }, [changeSong, currentSongIndex, inShuffle, isLooping, songs.length])

    return {
        songs, setSongs,
        albums, setAlbums,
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
    }
}

export default usePlayer