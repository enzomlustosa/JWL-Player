import { ArrowLeft, AudioLines, DiscAlbum, ListPlus, X } from 'lucide-react'
import React from 'react'
import { useUIContext } from '../Contexts/UI/UIContext'
import CreatePlaylistForm from './CreatePlaylistForm'
import AddTrackForm from './AddTrackForm'
import AddAlbumForm from './AddAlbumForm'

const viewTitles = {
    menu: 'Adicionar conteúdo',
    playlist: 'Criar playlist',
    track: 'Adicionar faixa',
    album: 'Adicionar álbum',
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
                        className="barlow fixed z-10 top-1/2 left-1/2 animate-fade-in
                                flex w-[92%] max-w-3xl min-h-[52%] max-h-[85vh] overflow-y-auto -translate-x-1/2 -translate-y-1/2
                                flex-col items-center justify-between
                                rounded-xl border-2 border-p_0/50 p-5
                                bg-p_03/20 glass-black"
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

                        {activeView === 'menu' && (
                            <>
                                <div className="flex h-full w-full flex-col items-center justify-center gap-6 p-6 md:flex-row md:justify-between md:p-10">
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
                    </div>
                </div>
            }
        </>
    )
}

export default ContentAdd
