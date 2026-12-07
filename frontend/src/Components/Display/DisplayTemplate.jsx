import NavBar from './NavBar'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'

function DisplayTemplate({ children, title }) {
    const { currentSongData, albums = [] } = usePlayerContext()

    const currentAlbum = albums.find(album => album.id === currentSongData?.album_id)

    return (
        <span
            style={{
                '--album-color': currentAlbum?.bgColor || currentSongData?.bgColor || '#5C0225'
            }}
            className="flex flex-col min-h-0 flex-1 min-w-0 m-2 px-6 pt-4 bg-linear-to-b from-p_03/25 to-50% to-p_03/10 rounded text-white overflow-auto lg:ml-0"
        >
            <NavBar />

            <main className="overflow-y-auto min-h-0 square-scroll">
                {title && (
                    <h1 className="text-3xl font-bold mb-5">
                        {title}
                    </h1>
                )}

                {children || (
                    <div className="flex flex-col gap-3 rounded-xl border border-p_0/30 bg-bg_02/60 p-6">
                        <h1 className="text-3xl font-bold">Display Template</h1>
                        <p className="text-sm text-fg_03">
                            Use este componente como template.
                        </p>
                    </div>
                )}
            </main>
        </span>
    )
}

export default DisplayTemplate
