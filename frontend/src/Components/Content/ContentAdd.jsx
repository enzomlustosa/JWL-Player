import { ArrowLeft, AudioLines, DiscAlbum, ListPlus, Palette, X } from 'lucide-react'
import React from 'react'
import { useUIContext } from '../Contexts/UI/UIContext'
import CreatePlaylistForm from './CreatePlaylistForm'
import AddTrackForm from './AddTrackForm'
import AddAlbumForm from './AddAlbumForm'
import ManageArtistsView from './ManageArtistsView'

const viewTitles = {
    menu: 'Adicionar conteúdo',
    playlist: 'Criar playlist',
    track: 'Adicionar faixa',
    album: 'Adicionar álbum',
    artist: 'Artistas',
}

function ContentAdd() {
    const [altText, setAltText] = React.useState('Criar playlist')
    const [altTextHover, setAltTextHover] = React.useState(false)
    const [activeView, setActiveView] = React.useState('menu')

    const { showAddContent, setShowAddContent } = useUIContext()

    function handleClose() {
        setActiveView('menu')
        setAltTextHover(false)
        setShowAddContent(false)
    }

    const menuCards = [
        {
            id: 'create-playlist',
            view: 'playlist',
            title: 'Criar playlist',
            description: 'Cria uma nova playlist e adicione suas faixas.',
            Icon: ListPlus,
        },
        {
            id: 'add-track',
            view: 'track',
            title: 'Adicionar faixa',
            description: 'Adiciona uma faixa à sua biblioteca com um arquivo de áudio e imagem local.',
            Icon: AudioLines,
        },
        {
            id: 'add-album',
            view: 'album',
            title: 'Adicionar álbum',
            description: 'Adicione um álbum e adicione diversas faixas com arquivos de áudio e imagem local.',
            Icon: DiscAlbum,
        },
        {
            id: 'add-artist',
            view: 'artist',
            title: 'Artistas',
            description: 'Crie um novo artista ou edite artistas existentes.',
            Icon: Palette,
        },
    ]

    return (
        <>
            {showAddContent &&
                <div
                    onClick={handleClose}
                    className="fixed z-10 h-screen w-screen bg-abw_0/50 backdrop-blur-md"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className={`barlow fixed z-10 top-1/2 left-1/2 animate-fade-in
                                flex w-[92%] max-w-3xl max-h-[85vh] -translate-x-1/2 -translate-y-1/2
                                flex-col items-center rounded-xl border-2 border-p_0/50 p-5
                                bg-p_03/20 glass-black ${
                                    activeView === 'menu'
                                        ? 'min-h-[52%] justify-between overflow-hidden'
                                        : 'justify-start gap-4 overflow-y-auto'
                                }`}
                    >
                        <div className="flex w-full flex-row items-center justify-between">
                            {activeView !== 'menu' ? (
                                <ArrowLeft
                                    onClick={() => setActiveView('menu')}
                                    className="size-8 text-white bg-p_03/75 rounded-full p-1 cursor-pointer hover:bg-p_0/50 transition-all duration-150"
                                />
                            ) : (
                                <span className="size-8" />
                            )}
                            <h1 className="text-xl font-bold text-white">{viewTitles[activeView]}</h1>
                            <X
                                onClick={handleClose}
                                className="size-8 text-white bg-p_03/75 rounded-full p-1 cursor-pointer hover:bg-p_0/50 transition-all duration-150"
                            />
                        </div>
                        {/* <div className="flex flex-row justify-center items-center overflow-y-auto"> */}
                        {activeView === 'menu' && (
                            <>
                                <div className="flex square-scroll relative select-none overflow-y-auto h-full w-full flex-col items-center justify-center gap-6 p-6 md:flex-row md:justify-between md:p-10">
                                    {/* <span className="bg-linear-[to_right,var(--color-p_03)_0%,transparent_10%,transparent_90%,var(--color-p_03)_100%] fixed pointer-none pointer-events-none w-full h-full inset-0 z-10"></span> */}
                                    {menuCards.map((card) => {
                                        const CardIcon = card.Icon
                                        return (
                                            <div
                                                key={card.id}
                                                id={card.id}
                                                onClick={() => setActiveView(card.view)}
                                                className="group flex aspect-square h-44 w-44 md:h-50 md:w-50
                                                            flex-col items-center justify-center
                                                            cursor-pointer rounded-lg p-5
                                                            glass-p_0 transition-all duration-300
                                                            hover:bg-p_0/20"
                                                onMouseEnter={() => {
                                                    setAltText(card.description)
                                                    setAltTextHover(true)
                                                }}
                                                onMouseLeave={() => {
                                                    setAltTextHover(false)
                                                }}
                                            >
                                                <CardIcon
                                                    className="aspect-square size-24 md:size-30 p-3
                                                            text-white opacity-40
                                                            transition-all duration-300
                                                            group-hover:p-0 group-hover:opacity-100"
                                                />
                                                <p
                                                    className="text-center text-lg md:text-xl font-bold
                                                            text-white opacity-40
                                                            transition-all duration-300
                                                            group-hover:opacity-100"
                                                >
                                                    {card.title}
                                                </p>
                                            </div>
                                        )
                                    })}
                                </div>

                                <h2 className={`transition-all text-center text-lg font-bold text-white
                                    ${altTextHover ? 'opacity-100 duration-100' : 'opacity-25 duration-500'}
                                    `}>
                                    {altText}
                                </h2>
                            </>
                        )}
                    {activeView === 'playlist' && <CreatePlaylistForm onClose={handleClose} />}
                    {activeView === 'track' && <AddTrackForm onClose={handleClose} />}
                    {activeView === 'album' && <AddAlbumForm onClose={handleClose} />}
                    {activeView === 'artist' && <ManageArtistsView onClose={handleClose} />}
                    </div>

                </div>
                // </div>
            }
        </>
    )
}

export default ContentAdd
