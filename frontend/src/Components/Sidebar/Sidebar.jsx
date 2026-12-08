import React from 'react'
import SidebarElement from './SidebarElement'

// import { images } from '../../assets/js/assets'
import HomeButton from './HomeButton'
import SearchButton from './SearchButton'
import YourLibraryButton from './YourLibraryButton'
import SidebarLogo from './SidebarLogo'

import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import { useUIContext } from '../Contexts/UI/UIContext'
import EmptySidebarElement from './EmptySidebarElement'

// eslint-disable-next-line no-unused-vars
function Sidebar({ moreInfoPopup, setMoreInfoPopup }) {

    const { setEditingPlaylistId, setViewingAlbumId, setEditingTrackId } = useUIContext()
    const {
        currentUser,
        songs = [],
        albums = [],
        playlists = [],
        libraryTrackIds = [],
        playTrackById,
        playPlaylist,
        playAlbum,
    } = usePlayerContext()
    const [hoveringSidebarElements, setHoveringSidebarElements,] = React.useState(false)
    const [hovering, setHovering] = React.useState(false)
    const [hoveringInput, setHoveringInput] = React.useState(false)
    const [collapsed, setCollapsed] = React.useState(false)
    const [searching, setSearching] = React.useState(false)
    const [searchQuery, setSearchQuery] = React.useState('')

    const libraryItems = React.useMemo(() => {
        const myId = currentUser?.id

        const savedTracks = songs
            .filter((song) => {
                if (song.albumId || song.album_id) return false
                if (myId) {
                    return song.uploadedById === myId || libraryTrackIds.includes(song.id)
                }
                return libraryTrackIds.includes(song.id)
            })
            .map((song) => ({
                key: `track-${song.id}`,
                kind: 'track',
                id: song.id,
                name: song.name,
                image: song.image,
                typeLabel: 'Faixa',
                subtitle: song.desc,
            }))

        const favoritePlaylistItems = playlists
            .filter((playlist) => playlist.isFavorites && (!myId || playlist.userId === myId))
            .map((playlist) => {
                const count = playlist.tracks?.length || 0
                return {
                    key: `playlist-${playlist.id}`,
                    kind: 'playlist',
                    isFavorites: true,
                    id: playlist.id,
                    name: playlist.name,
                    image: playlist.imageUrl,
                    typeLabel: 'Playlist',
                    subtitle: `${count} ${count === 1 ? 'curtida' : 'curtidas'}`,
                    raw: playlist,
                }
            })

        const playlistItems = playlists
            .filter((playlist) => !playlist.isFavorites && (!myId || playlist.userId === myId))
            .map((playlist) => ({
                key: `playlist-${playlist.id}`,
                kind: 'playlist',
                isFavorites: false,
                id: playlist.id,
                name: playlist.name,
                image: playlist.imageUrl,
                typeLabel: 'Playlist',
                subtitle: playlist.user?.name || `${playlist.tracks?.length || 0} faixas`,
                raw: playlist,
            }))

        const albumItems = albums
            .filter((album) => !myId || album.uploadedById === myId)
            .map((album) => ({
                key: `album-${album.id}`,
                kind: 'album',
                id: album.id,
                name: album.name,
                image: album.image,
                typeLabel: 'Álbum',
                subtitle: album.desc,
                raw: album,
            }))

        const combined = [...favoritePlaylistItems, ...savedTracks, ...playlistItems, ...albumItems]
        const term = searchQuery.trim().toLowerCase()
        if (!term) return combined

        return combined.filter(
            (item) =>
                item.name?.toLowerCase().includes(term) ||
                item.subtitle?.toLowerCase().includes(term)
        )
    }, [currentUser?.id, songs, albums, playlists, libraryTrackIds, searchQuery])

    let searchInputRef = React.useRef(null)

    function isFirefox() {
        return navigator.userAgent.toLowerCase().includes('firefox')
    }

    function focusOn() {
        if (collapsed) {
            setCollapsed(false)
            return
        } else {
            if (!hoveringInput) {
                if (searching) {
                    setCollapsed(true)
                    return
                }
            }
        }
        if (searchInputRef.current) {
            setSearching(true)
            searchInputRef.current.focus()
        }
    };

    function focusOff(colapse = true) {
        setCollapsed(colapse)
        setSearching(false)
    }

    React.useEffect(() => {
        if (!collapsed && searching && searchInputRef.current) {
            searchInputRef.current.focus()
        }
    }, [collapsed, searching])

    return (
        <>
            <div className={`h-full shrink-0 ${collapsed ? "w-30" : "w-110"} hidden xl:flex justify-baseline items-baseline flex-col transition-all duration-300`}>
                <div className={`overflow-visible flex flex-row items-center cursor-pointer justify-center gap-1 text-p_0 text-center font-bold text-3xl select-none relative left-5 transition-[left] duration-300`}
                    onClick={() => { setMoreInfoPopup(true) }}>
                    {/* <a target="_blank" rel="noopener noreferrer" href="https://github.com/enzomlustosa/JWL-Player"> */}
                    {/* <img draggable={false} src={!collapsed ? images.logoJWL : images.logoIcon} className={`select-none h-16 mt-3 mb-1 hover:scale-105 p-2 transition-all duration-300`}
                    /> */}
                    <div className="mt-3 overflow-visible">
                        <SidebarLogo
                            collapsed={collapsed} />
                    </div>
                    {/* </a> */}
                    {/* <p className={`relative top-1.5 ${collapsed ? "w-0" : "w-21"} transition-all duration-100 font-normal`}>JWL</p> */}
                </div>

                <div className="select-none h-full w-full p-2 flex flex-col overflow-hidden text-[rgba(255,255,255,1.0)] transition-all duration-300">
                    <HomeButton collapsed={collapsed} />
                    <SearchButton
                        collapsed={collapsed}
                        searching={searching}
                        searchInputRef={searchInputRef}
                        focusOn={focusOn}
                        setHoveringInput={setHoveringInput}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />
                    <div className="h-[85%] rounded-xl overflow-hidden flex flex-col shrink-0">
                        <YourLibraryButton
                            collapsed={collapsed}
                            hovering={hovering}
                            focusOff={focusOff}
                            onMouseEnter={() => setHovering(true)}
                            onMouseLeave={() => setHovering(false)}
                        />
                        <div className={`${isFirefox() ? "square-scroll" : ""} flex-1 ${hoveringSidebarElements ? "overflow-y-auto" : "overflow-y-hidden"}`}
                            onMouseEnter={() => setHoveringSidebarElements(true)}
                            onMouseLeave={() => setHoveringSidebarElements(false)}
                        >
                            <div className="flex flex-col items-start gap-2 mb-10 mt-2">
                                {
                                    libraryItems.length === 0 ? (
                                        <EmptySidebarElement
                                            collapsed={collapsed}
                                        />
                                    ) :
                                        libraryItems.map((item) => (
                                            <SidebarElement
                                                key={item.key}
                                                collapsed={collapsed}
                                                item={item}
                                                onPlay={(clickedItem) => {
                                                    if (clickedItem.kind === 'playlist') {
                                                        playPlaylist?.(clickedItem.raw, 0)
                                                        return
                                                    }
                                                    if (clickedItem.kind === 'album') {
                                                        playAlbum?.(clickedItem.raw, 0)
                                                        return
                                                    }
                                                    playTrackById?.(clickedItem.id)
                                                }}
                                                onSelect={(clickedItem) => {
                                                    if (clickedItem.kind === 'playlist') {
                                                        setEditingPlaylistId(clickedItem.id)
                                                        return
                                                    }
                                                    if (clickedItem.kind === 'album') {
                                                        setViewingAlbumId(clickedItem.id)
                                                        return
                                                    }
                                                    if (clickedItem.kind === 'track') {
                                                        setEditingTrackId(clickedItem.id)
                                                        return
                                                    }
                                                    playTrackById?.(clickedItem.id)
                                                }}
                                            />
                                        ))
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}
export default Sidebar