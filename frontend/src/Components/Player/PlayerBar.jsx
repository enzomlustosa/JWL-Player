// /* eslint-disable no-unused-vars */
// eslint-disable-next-line no-unused-vars
import React from 'react'
import PlayerControls from './PlayerControls'
import { Maximize2 } from 'lucide-react'
import { images } from '../../assets/js/assets'
import VolumeControls from './VolumeControls'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
//Music Format

// id: x,
// name: 'x',
// image: albumCovers.imgX,
// desc: 'x',
// bgColor: '#x',

function PlayerBar() {
    const { currentSongData, albums = [], isFancyOpen, setFancy } = usePlayerContext()
    const currentAlbum = albums.find(album => album.id === currentSongData?.album_id)

    return (
        <>
            <div id="player" className="bg-transparent glass-p_03 h-[10%] flex items-center justify-between text-abw_1 px-4">
                <div id="SongInfo" className="flex item-center gap-4 w-[20vw]">
                    <div className="group flex bg-black select-none">
                        <Maximize2 className="select-none pointer-none shrink-0 absolute w-[3vw] h-[3vw] max-w-[3vw] min-w-[3vw] p-1 text-white rounded cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300" aria-label="Abrir visualizador" onClick={() => setFancy(!isFancyOpen)} />
                        <img className="shrink-0 items-center h-18 aspect-square min-w-18 rounded cursor-pointer hover:opacity-30 hover:m-0 transition-all duration-300" src={currentAlbum?.image || currentSongData?.image || images.placeholder} alt="Capa do álbum" onClick={() => setFancy(!isFancyOpen)} />
                    </div>

                    <div className='flex justify-center flex-col text-ellipsis min-w-0'>
                        <p className=" truncate font-bold cursor-pointer hover:mr-0 hover:underline">{currentSongData?.name || 'Nenhuma faixa'}</p>
                        <p className=" truncate cursor-pointer text-fg_03 hover:underline hover:text-abw_1 transition-all duration-100">{currentSongData?.artist || ''}</p>
                    </div>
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