// eslint-disable-next-line no-unused-vars
import React from 'react'
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from 'lucide-react'
import PlayerProgressBar from './PlayerProgressBar'


const PlayerControls = ({ changeSong, progress, setProgress, currentSongData, setCurrentSongData, currentSongIndex, setCurrentSongIndex, audioRef, isPlaying, setIsPlaying, isLooping, setIsLooping, inShuffle, setInShuffle }) => {

    return (
        <div className="flex flex-col items-center gap-2 w-full select-none">
            {/* Player Controls */}
            <div className='flex items-center justify-center w-100 gap-5'>
                <button id="shuffle" onClick={() => setInShuffle(!inShuffle)} aria-label="Aleatório">
                    <Shuffle className={`w-4 h-4 cursor-pointer ${inShuffle ? 'text-p_0 opacity-100' : 'opacity-50'} hover:opacity-100 hover:scale-105 transition-all duration-200`} />
                </button>

                <button id="prev" aria-label="Anterior" onClick={() => {
                    if (progress > 3) {
                        // changeSong("update")
                        setProgress(0.1);
                        audioRef.current.currentTime = 0
                    } else {
                        changeSong(currentSongIndex - 1);
                    }
                }}>
                    <SkipBack className='w-4 h-4 fill-current cursor-pointer opacity-50 hover:opacity-100 hover:scale-105 transition-all duration-200' />
                </button>
                <button id="play-pause" aria-label={isPlaying ? "Pausar" : "Reproduzir"} onClick={() => {
                    setProgress(audioRef.current.currentTime)
                    if (!isPlaying) {
                        audioRef.current.play();
                        audioRef.current.currentTime = progress;
                        setIsPlaying(true)
                    } else {
                        setIsPlaying(false)
                        audioRef.current.pause();
                    }
                }}

                >
                    {isPlaying ? (
                        <Pause className='w-8 h-8 fill-current cursor-pointer hover:opacity-50 hover:scale-105 transition-all duration-200' />
                    ) : (
                        <Play className='w-8 h-8 fill-current cursor-pointer hover:opacity-50 hover:scale-105 transition-all duration-200' />
                    )}
                </button>

                <button id="next" aria-label="Próxima" onClick={() => {
                    changeSong(currentSongIndex + 1)
                }}>
                    <SkipForward className='w-4 h-4 fill-current cursor-pointer opacity-50 hover:opacity-100 hover:scale-105 transition-all duration-200' />
                </button>

                <button id="repeat" onClick={() => setIsLooping(!isLooping)} aria-label="Repetir">
                    <Repeat className={`w-4 h-4 cursor-pointer ${isLooping ? 'text-p_0 opacity-100' : 'opacity-50'} hover:opacity-100 hover:scale-105 transition-all duration-200`} />
                </button>

            </div>
            {/* ProgressBar */}
            <PlayerProgressBar
                isPlaying={isPlaying}
                isLooping={isLooping}
                progress={progress}
                setProgress={setProgress}
                currentSongData={currentSongData}
                setCurrentSongData={setCurrentSongData}
                currentSongIndex={currentSongIndex}
                setCurrentSongIndex={setCurrentSongIndex}
                audioRef={audioRef}
                changeSong={changeSong}
            />
        </div>
    )
}

export default PlayerControls