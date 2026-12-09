import React from 'react'
import { Globe, Heart, Lock, Play, Trash2, X } from 'lucide-react'
import { toast } from 'sonner'
import { useUIContext } from '../Contexts/UI/UIContext'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import { apiRequest, formatDateBR, formatDuration } from '../../services/api'
import { images } from '../../assets/js/assets'

function AlbumDetailContent({ album, onClose }) {
    const {
        currentUser,
        likedTrackIds = [],
        toggleLikeTrack,
        playAlbum,
        refreshLibrary,
    } = usePlayerContext()

    const isOwner = Boolean(currentUser?.id && (!album.uploadedById || album.uploadedById === currentUser.id))
    const isAlbumPublic = album.isPublic !== false
    const [confirmDelete, setConfirmDelete] = React.useState(false)
    const [deleting, setDeleting] = React.useState(false)
    const [togglingVisibility, setTogglingVisibility] = React.useState(false)

    const albumTracks = album.tracks || []

    async function handleToggleVisibility() {
        if (togglingVisibility || !isOwner) return
        setTogglingVisibility(true)
        try {
            const nextPublic = !isAlbumPublic
            await apiRequest(`/albums/${album.id}`, {
                method: 'PUT',
                body: { isPublic: nextPublic },
            })
            await refreshLibrary?.()
            toast.success(nextPublic ? 'Álbum agora é público!' : 'Álbum agora é privado!')
        } catch (err) {
            toast.error(err.message || 'Erro ao alterar visibilidade do álbum.')
        } finally {
            setTogglingVisibility(false)
        }
    }

    async function handleDeleteAlbum() {
        if (deleting) return
        setDeleting(true)
        try {
            await apiRequest(`/albums/${album.id}`, { method: 'DELETE' })
            await refreshLibrary?.()
            toast.success('Álbum e faixas removidos.')
            onClose()
        } catch (err) {
            toast.error(err.message || 'Erro ao remover álbum.')
        } finally {
            setDeleting(false)
        }
    }

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-20 flex items-center justify-center bg-abw_0/60 backdrop-blur-md p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="barlow animate-fade-in flex w-full max-w-2xl max-h-[85vh] flex-col gap-5 overflow-hidden rounded-xl border-2 border-p_0/50 bg-p_03/20 glass-black p-6 text-abw_1"
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                        <img
                            src={album.image || images.placeholder}
                            alt={album.name}
                            className="h-24 w-24 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                            <p className="text-xs font-bold uppercase tracking-wider text-p_0">Álbum</p>
                            <h1 className="truncate text-2xl font-bold text-white">{album.name}</h1>
                            <p className="truncate text-sm text-fg_03">{album.desc}</p>
                            {album.createdAt && (
                                <p className="text-xs text-fg_02 mt-1">
                                    Adicionado em {formatDateBR(album.createdAt)} • {albumTracks.length} faixas
                                </p>
                            )}
                        </div>
                    </div>

                    <X
                        onClick={onClose}
                        className="size-8 shrink-0 cursor-pointer rounded-full bg-p_03/75 p-1 text-white transition-all duration-150 hover:bg-p_0/50"
                    />
                </div>

                {isOwner && confirmDelete ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-p_0/60 bg-p_03/30 px-4 py-3">
                        <span className="text-sm font-bold text-white">
                            Tem certeza? Isso excluirá o álbum, todas as faixas e os arquivos do servidor.
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setConfirmDelete(false)}
                                className="cursor-pointer rounded-full border border-bg_03 px-4 py-1.5 text-xs font-bold text-fg_03 hover:text-white"
                            >
                                Cancelar
                            </button>
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={handleDeleteAlbum}
                                className="cursor-pointer rounded-full bg-p_0 px-4 py-1.5 text-xs font-bold text-white hover:bg-p_01 disabled:opacity-60"
                            >
                                {deleting ? 'Excluindo...' : 'Sim, excluir tudo'}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                            type="button"
                            onClick={() => playAlbum?.(album, 0)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-p_0 px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-p_01"
                        >
                            <Play className="size-4 fill-current" />
                            Tocar do início
                        </button>

                        {isOwner && (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={togglingVisibility || deleting}
                                    onClick={handleToggleVisibility}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-bg_03 bg-bg_01/70 px-4 py-2 text-xs font-bold text-abw_1 transition-colors hover:border-p_0/50 disabled:opacity-60"
                                >
                                    {isAlbumPublic ? (
                                        <>
                                            <Globe className="size-3.5 text-p_0" />
                                            Público
                                        </>
                                    ) : (
                                        <>
                                            <Lock className="size-3.5 text-p_0" />
                                            Privado
                                        </>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setConfirmDelete(true)}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-p_0/50 px-4 py-2 text-xs font-bold text-p_0 transition-colors hover:bg-p_0/15"
                                >
                                    <Trash2 className="size-3.5" />
                                    Excluir álbum
                                </button>
                            </div>
                        )}
                    </div>
                )}

                <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto pr-1">
                    {albumTracks.length === 0 ? (
                        <p className="rounded-lg bg-bg_01/60 p-6 text-center text-sm text-fg_03">
                            Nenhuma faixa encontrada neste álbum.
                        </p>
                    ) : (
                        albumTracks.map((track, index) => {
                            const isLiked = likedTrackIds.includes(track.id)
                            return (
                                <div
                                    key={track.id}
                                    onClick={() => playAlbum?.(album, index)}
                                    className="group flex cursor-pointer items-center gap-3 rounded-lg bg-bg_01/70 px-3 py-2.5 transition-colors hover:bg-p_0/20"
                                >
                                    <span className="w-6 text-xs font-bold text-fg_03">{index + 1}</span>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-bold text-white">{track.name}</p>
                                        <p className="truncate text-xs text-fg_03">{track.desc}</p>
                                    </div>
                                    <span className="text-xs text-fg_03">
                                        {track.durationFormatted || formatDuration(track.duration)}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            toggleLikeTrack?.(track.id)
                                        }}
                                        className="cursor-pointer rounded-full p-1 hover:bg-white/10"
                                        title={isLiked ? 'Descurtir' : 'Curtir'}
                                    >
                                        <Heart className={`size-4 ${isLiked ? 'fill-p_0 text-p_0' : 'text-fg_03 hover:text-white'}`} />
                                    </button>
                                </div>
                            )
                        })
                    )}
                </div>
            </div>
        </div>
    )
}

function AlbumDetailModal() {
    const { viewingAlbumId, setViewingAlbumId } = useUIContext()
    const { albums = [] } = usePlayerContext()

    if (!viewingAlbumId) return null

    const album = albums.find((a) => a.id === viewingAlbumId)
    if (!album) return null

    return (
        <AlbumDetailContent
            key={album.id}
            album={album}
            onClose={() => setViewingAlbumId(null)}
        />
    )
}

export default AlbumDetailModal
