import React from 'react'
import { CheckCircle2, Heart, Lock, Play, PlusCircle, RefreshCw, Trash2, WifiOff } from 'lucide-react'
import { toast } from 'sonner'
import DisplayTemplate from './DisplayTemplate'
import { useUIContext } from '../Contexts/UI/UIContext'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import { images } from '../../assets/js/assets'
import { apiRequest, formatDateBR, formatDuration } from '../../services/api'
import GlowButton from '../Misc/GlowButton'
import UserAttribution from '../Content/UserAttribution'

function getTimeOfDay(hour = new Date().getHours()) {
    if (hour >= 18 || hour < 6) return "Boa noite"
    if (hour < 12) return "Bom dia"
    return "Boa tarde"
}

function DisplayHome() {
    const {
        userName,
        setShowAddContent,
        setEditingPlaylistId,
        setViewingAlbumId,
        setEditingTrackId,
    } = useUIContext()
    const [confirmDeleteTrackId, setConfirmDeleteTrackId] = React.useState(null)
    const [refreshingLibrary, setRefreshingLibrary] = React.useState(false)

    const {
        currentUser,
        songs = [],
        albums = [],
        playlists = [],
        likedTrackIds = [],
        toggleLikeTrack,
        libraryTrackIds = [],
        toggleLibraryTrack,
        loadingLibrary,
        hasLoadedLibrary,
        libraryError,
        refreshLibrary,
        playQueue,
        playAlbum,
        playPlaylist,
    } = usePlayerContext()

    async function handleDeleteTrack(trackId) {
        try {
            await apiRequest(`/tracks/${trackId}`, { method: 'DELETE' })
            setConfirmDeleteTrackId(null)
            await refreshLibrary?.()
            toast.success('Faixa removida.')
        } catch (err) {
            toast.error(err.message || 'Erro ao remover faixa.')
        }
    }

    async function handleRefreshLibrary() {
        if (refreshingLibrary || !refreshLibrary) return
        setRefreshingLibrary(true)
        try {
            await refreshLibrary()
        } finally {
            setRefreshingLibrary(false)
        }
    }

    const standaloneSongs = songs.filter((song) => !song.albumId && !song.album_id)
    const isLibraryEmpty =
        standaloneSongs.length === 0 && albums.length === 0 && playlists.length === 0

    return (
        <DisplayTemplate>
            <h1 className="text-3xl font-bold mb-5">
                {getTimeOfDay()}, {userName}
            </h1>

            {libraryError && (
                <div className="mb-6 flex flex-col items-center justify-center gap-3 rounded-xl border border-p_0/40 bg-bg_02/80 p-8 text-center">
                    <WifiOff className="size-10 text-p_0" />
                    <h2 className="text-xl font-bold text-white">Servidor indisponível</h2>
                    <p className="text-sm text-fg_03">{libraryError}</p>
                    <GlowButton onClick={handleRefreshLibrary}>
                        <RefreshCw className="size-4" />
                        Tentar novamente
                    </GlowButton>
                </div>
            )}

            {loadingLibrary && !hasLoadedLibrary ? (
                <div className="space-y-8">
                    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={i}
                                className="flex h-20 animate-pulse items-center gap-3 rounded-lg bg-p_03/30 p-3"
                            >
                                <div className="h-14 w-14 shrink-0 rounded bg-p_03/60" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-3.5 w-3/4 rounded bg-p_03/60" />
                                    <div className="h-3 w-1/2 rounded bg-p_03/40" />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[...Array(4)].map((_, i) => (
                            <div
                                key={i}
                                className="flex flex-col gap-3 rounded-xl bg-p_03/25 p-4 animate-pulse"
                            >
                                <div className="aspect-square w-full rounded-lg bg-p_03/60" />
                                <div className="h-4 w-3/4 rounded bg-p_03/60" />
                                <div className="h-3 w-1/2 rounded bg-p_03/40" />
                            </div>
                        ))}
                    </div>
                </div>
            ) : !libraryError && (
                <>
                    {isLibraryEmpty ? (
                        <div className="mb-8 flex flex-col items-center justify-center gap-3 rounded-xl border border-p_0/30 bg-bg_02/60 p-8 text-center">
                            <h2 className="text-xl font-bold text-white">Sua biblioteca está vazia</h2>
                            <p className="text-sm text-fg_03">
                                Envie suas primeiras faixas MP3, álbuns ou crie uma playlist para começar.
                            </p>
                            <GlowButton onClick={() => setShowAddContent(true)}>
                                Adicionar conteúdo
                            </GlowButton>
                        </div>
                    ) : (
                        <>
                            {standaloneSongs.length > 0 && (
                                <>
                                    <div className="mb-4 flex items-center gap-3">
                                        <h2 className="text-2xl font-bold">Faixas únicas</h2>
                                        <button
                                            type="button"
                                            onClick={handleRefreshLibrary}
                                            disabled={refreshingLibrary || loadingLibrary}
                                            aria-label="Atualizar faixas únicas"
                                            title="Atualizar biblioteca"
                                            className="cursor-pointer rounded-full p-2 text-fg_03 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-wait disabled:opacity-60"
                                        >
                                            <RefreshCw className={`size-4 ${refreshingLibrary ? 'animate-spin' : ''}`} />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                                        {standaloneSongs.map((song, index) => {
                                            const isLiked = likedTrackIds.includes(song.id)
                                            const isInLibrary = libraryTrackIds.includes(song.id)

                                            return (
                                                <div
                                                    key={song.id}
                                                    onClick={() => setEditingTrackId(song.id)}
                                                    className="group flex cursor-pointer items-center gap-3 rounded-lg bg-p_03/30 hover:bg-p_0/25 p-2 transition-colors"
                                                >
                                                    <button
                                                        type="button"
                                                        title="Tocar faixa"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            playQueue?.(standaloneSongs, index)
                                                        }}
                                                        className="h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded"
                                                    >
                                                        <img
                                                            src={song.image || images.placeholder}
                                                            alt={song.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    </button>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center gap-1.5 min-w-0">
                                                            <p className="truncate font-bold text-white">{song.name}</p>
                                                            {song.isPublic === false && (
                                                                <Lock className="size-3 shrink-0 text-fg_03" title="Privada" />
                                                            )}
                                                        </div>
                                                        <p className="truncate text-xs text-fg_03">
                                                            {song.desc} • {song.durationFormatted || formatDuration(song.duration)}
                                                        </p>
                                                        <UserAttribution user={song.uploadedBy} />
                                                    </div>
                                                    <div className="flex shrink-0 items-center gap-1 pr-1">
                                                        {confirmDeleteTrackId === song.id ? (
                                                            <div
                                                                onClick={(e) => e.stopPropagation()}
                                                                className="flex items-center gap-1"
                                                            >
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setConfirmDeleteTrackId(null)}
                                                                    className="cursor-pointer rounded-full border border-bg_03 px-2 py-1 text-[11px] font-bold text-fg_03 hover:text-white"
                                                                >
                                                                    Não
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleDeleteTrack(song.id)}
                                                                    className="cursor-pointer rounded-full bg-p_0 px-2 py-1 text-[11px] font-bold text-white hover:bg-p_01"
                                                                >
                                                                    Excluir?
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <>
                                                                <button
                                                                    type="button"
                                                                    title={isLiked ? 'Descurtir' : 'Curtir'}
                                                                    onClick={(e) => {
                                                                        e.stopPropagation()
                                                                        toggleLikeTrack?.(song.id)
                                                                    }}
                                                                    className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-white/10"
                                                                >
                                                                    <Heart
                                                                        className={`size-4 transition-colors ${
                                                                            isLiked ? 'fill-p_0 text-p_0' : 'text-fg_03 hover:text-white'
                                                                        }`}
                                                                    />
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    title={isInLibrary ? 'Remover da biblioteca' : 'Adicionar à biblioteca'}
                                                                    onClick={(e) => {
                                                                        e.stopPropagation()
                                                                        toggleLibraryTrack?.(song.id)
                                                                    }}
                                                                    className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-white/10"
                                                                >
                                                                    {isInLibrary ? (
                                                                        <CheckCircle2 className="size-4 text-p_0" />
                                                                    ) : (
                                                                        <PlusCircle className="size-4 text-fg_03 hover:text-white" />
                                                                    )}
                                                                </button>
                                                                {currentUser?.id && song.uploadedById === currentUser.id && (
                                                                    <button
                                                                        type="button"
                                                                        title="Excluir faixa"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation()
                                                                            setConfirmDeleteTrackId(song.id)
                                                                        }}
                                                                        className="cursor-pointer rounded-full p-1.5 text-fg_03 transition-colors hover:bg-white/10 hover:text-p_0"
                                                                    >
                                                                        <Trash2 className="size-4" />
                                                                    </button>
                                                                )}
                                                                <button
                                                                    type="button"
                                                                    title="Tocar faixa"
                                                                    onClick={(e) => {
                                                                        e.stopPropagation()
                                                                        playQueue?.(standaloneSongs, index)
                                                                    }}
                                                                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-p_0 text-white opacity-0 transition-opacity hover:bg-p_01 group-hover:opacity-100"
                                                                >
                                                                    <Play className="size-4 fill-current" />
                                                                </button>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </>
                            )}

                            {albums.length > 0 && (
                                <>
                                    <div className="mb-4 flex items-center gap-3">
                                        <h2 className="text-2xl font-bold">Álbuns</h2>
                                        <button
                                            type="button"
                                            onClick={handleRefreshLibrary}
                                            disabled={refreshingLibrary || loadingLibrary}
                                            aria-label="Atualizar álbuns"
                                            title="Atualizar biblioteca"
                                            className="cursor-pointer rounded-full p-2 text-fg_03 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-wait disabled:opacity-60"
                                        >
                                            <RefreshCw className={`size-4 ${refreshingLibrary ? 'animate-spin' : ''}`} />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                                        {albums.map((album) => (
                                            <div
                                                key={album.id}
                                                onClick={() => setViewingAlbumId(album.id)}
                                                className="group flex cursor-pointer flex-col gap-2 rounded-xl bg-p_03/25 hover:bg-p_03/45 p-4 transition-colors"
                                            >
                                                <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                                                    <img
                                                        src={album.image || images.placeholder}
                                                        alt={album.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                    <button
                                                        type="button"
                                                        title="Tocar álbum do início"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            playAlbum?.(album, 0)
                                                        }}
                                                        className="absolute bottom-2 right-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-p_0 text-white opacity-0 shadow-lg transition-all duration-200 hover:scale-105 group-hover:opacity-100"
                                                    >
                                                        <Play className="size-5 fill-current" />
                                                    </button>
                                                </div>
                                                <div className="flex items-center justify-between gap-1.5">
                                                    <p className="truncate font-bold text-white">{album.name}</p>
                                                    {album.isPublic === false && (
                                                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-bg_03 px-2 py-0.5 text-[10px] font-bold text-fg_03">
                                                            <Lock className="size-2.5 text-p_0" />
                                                            Privado
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="truncate text-xs text-fg_03">
                                                    {album.desc} • {album.tracks?.length || 0} faixas
                                                </p>
                                                <UserAttribution user={album.uploadedBy} />
                                                {album.createdAt && (
                                                    <p className="text-[11px] text-fg_02">
                                                        Adicionado em {formatDateBR(album.createdAt)}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {playlists.length > 0 && (
                                <>
                                    <div className="mb-4 flex items-center gap-3">
                                        <h2 className="text-2xl font-bold">Playlists</h2>
                                        <button
                                            type="button"
                                            onClick={handleRefreshLibrary}
                                            disabled={refreshingLibrary || loadingLibrary}
                                            aria-label="Atualizar playlists"
                                            title="Atualizar biblioteca"
                                            className="cursor-pointer rounded-full p-2 text-fg_03 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-wait disabled:opacity-60"
                                        >
                                            <RefreshCw className={`size-4 ${refreshingLibrary ? 'animate-spin' : ''}`} />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                                        {playlists.map((playlist) => (
                                            <div
                                                key={playlist.id}
                                                onClick={() => setEditingPlaylistId(playlist.id)}
                                                className="group flex cursor-pointer flex-col gap-2 rounded-xl bg-p_03/25 hover:bg-p_03/45 p-4 transition-colors"
                                            >
                                                <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                                                    {playlist.isFavorites && !playlist.imageUrl ? (
                                                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-p_0 via-p_01 to-p_03">
                                                            <Heart className="size-16 fill-white text-white" />
                                                        </div>
                                                    ) : (
                                                        <img
                                                            src={playlist.imageUrl || images.placeholder}
                                                            alt={playlist.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    )}
                                                    <button
                                                        type="button"
                                                        title="Tocar playlist do início"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            playPlaylist?.(playlist, 0)
                                                        }}
                                                        className="absolute bottom-2 right-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-p_0 text-white opacity-0 shadow-lg transition-all duration-200 hover:scale-105 group-hover:opacity-100"
                                                    >
                                                        <Play className="size-5 fill-current" />
                                                    </button>
                                                </div>
                                                <div className="flex items-center justify-between gap-1.5">
                                                    <p className="truncate font-bold text-white">{playlist.name}</p>
                                                    {!playlist.isFavorites && playlist.isPublic === false && (
                                                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-bg_03 px-2 py-0.5 text-[10px] font-bold text-fg_03">
                                                            <Lock className="size-2.5 text-p_0" />
                                                            Privada
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="truncate text-xs text-fg_03">
                                                    {playlist.isFavorites
                                                        ? `${playlist.tracks?.length || 0} ${(playlist.tracks?.length || 0) === 1 ? 'música curtida' : 'músicas curtidas'}`
                                                        : playlist.description || `${playlist.tracks?.length || 0} faixas`}
                                                </p>
                                                {playlist.isFavorites ? (
                                                    <p className="text-[11px] text-p_0 font-semibold">
                                                        Playlist fixa
                                                    </p>
                                                ) : playlist.createdAt && (
                                                    <p className="text-[11px] text-fg_02">
                                                        Criada em {formatDateBR(playlist.createdAt)}
                                                    </p>
                                                )}
                                                {!playlist.isFavorites && <UserAttribution user={playlist.user} />}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    )}
                </>
            )}
        </DisplayTemplate>
    )
}

export default DisplayHome
