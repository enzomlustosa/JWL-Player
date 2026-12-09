// /* eslint-disable no-unused-vars */
// eslint-disable-next-line no-unused-vars
import React from 'react'
import PlayerControls from './PlayerControls'
import { Heart, Maximize2 } from 'lucide-react'
import { images } from '../../assets/js/assets'
import VolumeControls from './VolumeControls'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import AddTrackToPlaylistButton from '../Content/AddTrackToPlaylistButton'
//Music Format

// id: x,
// name: 'x',
// image: albumCovers.imgX,
// desc: 'x',
// bgColor: '#x',

function PlayerBar() {
    const {
        currentSongData,
        albums = [],
        isFancyOpen,
        setFancy,
        likedTrackIds = [],
        toggleLikeTrack,
    } = usePlayerContext()
    const currentAlbum = albums.find(album => album.id === currentSongData?.album_id)
    const isLiked = currentSongData?.id ? likedTrackIds.includes(currentSongData.id) : false

    return (
        <>
            <div id="player" className="bg-transparent glass-p_03 h-[10%] flex items-center justify-between text-abw_1 px-4">
                <div id="SongInfo" className="flex items-center gap-4 w-[24vw] min-w-0">
                    <div
                        className="group relative flex h-18 w-18 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded bg-black select-none"
                        onClick={() => setFancy(!isFancyOpen)}
                    >
                        <img
                            className="h-full w-full object-cover transition-all duration-300 group-hover:opacity-35"
                            src={currentAlbum?.image || currentSongData?.image || images.placeholder}
                            alt="Capa do álbum"
                        />
                        <Maximize2
                            className="pointer-events-none absolute inset-0 m-auto size-7 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            aria-label="Abrir visualizador"
                        />
                    </div>

                    <div className='flex justify-center flex-col text-ellipsis min-w-0'>
                        <p className=" truncate font-bold cursor-pointer hover:mr-0 hover:underline">{currentSongData?.name || 'Nenhuma faixa'}</p>
                        <p className=" truncate cursor-pointer text-fg_03 hover:underline hover:text-abw_1 transition-all duration-100">{currentSongData?.artist || ''}</p>
                    </div>

                    {currentSongData?.id && (
                        <button
                            type="button"
                            title={isLiked ? 'Descurtir' : 'Curtir'}
                            onClick={() => toggleLikeTrack?.(currentSongData.id)}
                            className="shrink-0 cursor-pointer rounded-full p-2 transition-colors hover:bg-white/10"
                        >
                            <Heart className={`size-5 ${isLiked ? 'fill-p_0 text-p_0' : 'text-fg_03 hover:text-white'}`} />
                        </button>
                    )}
                    {currentSongData?.id && <AddTrackToPlaylistButton trackId={currentSongData.id} className="size-9" />}
                </div>
                <div className='flex xl:hidden'>

                </div>
                <div id="PlayerControls" className=''>
                    <PlayerControls />
                </div>
                <div id="volumeControl">
                    <VolumeControls />
                </div>
            </div>
        </>
    )
}

export default PlayerBar
