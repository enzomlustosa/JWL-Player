import React from 'react'
import { Heart, ImagePlus, Play, Plus, Search, Trash2, X } from 'lucide-react'
import { toast } from 'sonner'
import { useUIContext } from '../Contexts/UI/UIContext'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import { apiRequest, formatDuration } from '../../services/api'
import { images } from '../../assets/js/assets'
import VisibilityToggle from './VisibilityToggle'

function PlaylistEditContent({ playlist, onClose }) {
    const {
        currentUser,
        songs = [],
        likedTrackIds = [],
        toggleLikeTrack,
        playPlaylist,
        playTrackById,
        refreshLibrary,
    } = usePlayerContext()

    const isFavorites = Boolean(playlist.isFavorites)
    const isOwner = Boolean(currentUser?.id && playlist.userId === currentUser.id)
    const [name, setName] = React.useState(playlist.name || '')
    const [description, setDescription] = React.useState(playlist.description || '')
    const [isPublic, setIsPublic] = React.useState(playlist.isPublic !== false)
    const [coverFile, setCoverFile] = React.useState(null)
    const [coverPreview, setCoverPreview] = React.useState(playlist.imageUrl || '')
    const [search, setSearch] = React.useState('')
    const [saving, setSaving] = React.useState(false)
    const [confirmDelete, setConfirmDelete] = React.useState(false)

    React.useEffect(() => {
        return () => {
            if (coverPreview && coverPreview.startsWith('blob:')) {
                URL.revokeObjectURL(coverPreview)
            }
        }
    }, [coverPreview])

    const playlistTracks = playlist.tracks || []
    const playlistTrackIds = new Set(playlistTracks.map((t) => t.id))

    const availableSongs = songs.filter((song) => {
        if (playlistTrackIds.has(song.id)) return false
        const term = search.trim().toLowerCase()
        if (!term) return true
        return (
            song.name?.toLowerCase().includes(term) ||
            song.desc?.toLowerCase().includes(term)
        )
    })

    function handleCoverChange(e) {
        const file = e.target.files?.[0]
        if (!file) return
        setCoverFile(file)
        setCoverPreview(URL.createObjectURL(file))
    }

    async function handleSave(e) {
        e.preventDefault()
        if (saving || isFavorites || !isOwner) return

        if (!name.trim()) {
            toast.error('Dê um nome para a playlist.')
            return
        }

        setSaving(true)
        try {
            const formData = new FormData()
            formData.append('name', name.trim())
            formData.append('description', description.trim())
            formData.append('isPublic', String(isPublic))
            if (coverFile) formData.append('cover', coverFile)

            await apiRequest(`/playlists/${playlist.id}`, {
                method: 'PUT',
                body: formData,
            })
            await refreshLibrary?.()
            toast.success('Playlist atualizada!')
        } catch (err) {
            toast.error(err.message || 'Erro ao atualizar playlist.')
        } finally {
            setSaving(false)
        }
    }

    async function handleDeletePlaylist() {
        if (isFavorites) return
        setSaving(true)
        try {
            await apiRequest(`/playlists/${playlist.id}`, { method: 'DELETE' })
            await refreshLibrary?.()
            toast.success('Playlist removida.')
            onClose()
        } catch (err) {
            toast.error(err.message || 'Erro ao remover playlist.')
        } finally {
            setSaving(false)
        }
    }

    async function handleAddTrack(trackId) {
        try {
            await apiRequest(`/playlists/${playlist.id}/tracks`, {
                method: 'POST',
                body: { trackId },
            })
            await refreshLibrary?.()
            toast.success('Faixa adicionada à playlist!')
        } catch (err) {
            toast.error(err.message || 'Erro ao adicionar faixa.')
        }
    }

    async function handleRemoveTrack(trackId) {
        try {
            await apiRequest(`/playlists/${playlist.id}/tracks/${trackId}`, {
                method: 'DELETE',
            })
            await refreshLibrary?.()
            toast.success('Faixa removida da playlist.')
        } catch (err) {
            toast.error(err.message || 'Erro ao remover faixa.')
        }
    }

    if (isFavorites) {
        return (
            <div
                onClick={onClose}
                className="fixed inset-0 z-20 flex items-center justify-center bg-abw_0/60 backdrop-blur-md p-4"
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    className="barlow animate-fade-in flex w-full max-w-3xl max-h-[88vh] flex-col gap-5 overflow-y-auto rounded-xl border-2 border-p_0/50 bg-p_03/20 glass-black p-6 text-abw_1"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4 min-w-0">
                            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-p_0 via-p_01 to-p_03 shadow-lg">
                                <Heart className="size-12 fill-white text-white" />
                            </div>
                            <div className="min-w-0 flex flex-col gap-1.5">
                                <p className="text-xs font-bold uppercase tracking-wider text-p_0">Playlist fixa</p>
                                <h1 className="truncate text-2xl font-bold text-white">Meus Favoritos</h1>
                                <p className="text-sm text-fg_03">
                                    Suas músicas curtidas • {playlistTracks.length}{' '}
                                    {playlistTracks.length === 1 ? 'faixa' : 'faixas'}
                                </p>
                                <div className="pt-1">
                                    <button
                                        type="button"
                                        onClick={() => playPlaylist?.(playlist, 0)}
                                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-p_0 px-5 py-1.5 text-sm font-bold text-white transition-colors hover:bg-p_01"
                                    >
                                        <Play className="size-4 fill-current" />
                                        Tocar do início
                                    </button>
                                </div>
                            </div>
                        </div>

                        <X
                            onClick={onClose}
                            className="size-8 shrink-0 cursor-pointer rounded-full bg-p_03/75 p-1 text-white transition-all duration-150 hover:bg-p_0/50"
                        />
                    </div>

                    <div className="flex flex-col gap-2 border-t border-bg_03 pt-4">
                        <h2 className="text-sm font-bold uppercase tracking-wide text-fg_03">
                            Músicas curtidas ({playlistTracks.length})
                        </h2>
                        {playlistTracks.length === 0 ? (
                            <p className="rounded-lg bg-bg_01/60 p-4 text-center text-sm text-fg_03">
                                Você ainda não curtiu nenhuma música. Clique no coração de qualquer faixa para adicioná-la aqui!
                            </p>
                        ) : (
                            <div className="flex max-h-56 flex-col gap-1.5 overflow-y-auto pr-1">
                                {playlistTracks.map((track, index) => (
                                    <div
                                        key={track.id}
                                        onClick={() => playPlaylist?.(playlist, index)}
                                        className="group flex cursor-pointer items-center gap-3 rounded-lg bg-bg_01/70 px-3 py-2 transition-colors hover:bg-p_0/20"
                                    >
                                        <span className="w-5 text-xs font-bold text-fg_03">{index + 1}</span>
                                        <img
                                            src={track.image || images.placeholder}
                                            alt={track.name}
                                            className="h-9 w-9 shrink-0 rounded object-cover"
                                        />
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
                                            className="cursor-pointer rounded-full p-1.5 hover:bg-white/10"
                                            title="Descurtir"
                                        >
                                            <Heart className="size-4 fill-p_0 text-p_0" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col gap-2 border-t border-bg_03 pt-4">
                        <div className="flex items-center justify-between gap-3">
                            <h2 className="text-sm font-bold uppercase tracking-wide text-fg_03">
                                Curtir músicas
                            </h2>
                            <div className="flex items-center gap-2 rounded-lg border border-bg_03 bg-bg_01/80 px-3 py-1.5">
                                <Search className="size-4 text-fg_03" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Buscar faixas para curtir..."
                                    className="w-48 bg-transparent text-xs text-abw_1 placeholder:text-fg_02 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex max-h-44 flex-col gap-1.5 overflow-y-auto pr-1">
                            {availableSongs.length === 0 ? (
                                <p className="py-3 text-center text-xs text-fg_03">
                                    Todas as faixas disponíveis já estão nos seus favoritos.
                                </p>
                            ) : (
                                availableSongs.slice(0, 30).map((song) => (
                                    <div
                                        key={song.id}
                                        onClick={() => playTrackById?.(song.id)}
                                        className="flex cursor-pointer items-center gap-3 rounded-lg bg-bg_01/50 px-3 py-1.5 transition-colors hover:bg-p_0/15"
                                    >
                                        <img
                                            src={song.image || images.placeholder}
                                            alt={song.name}
                                            className="h-8 w-8 shrink-0 rounded object-cover"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-semibold text-white">{song.name}</p>
                                            <p className="truncate text-xs text-fg_03">{song.desc}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                toggleLikeTrack?.(song.id)
                                            }}
                                            className="cursor-pointer rounded-full p-1.5 hover:bg-white/10"
                                            title="Curtir"
                                        >
                                            <Heart className="size-4 text-fg_03 hover:text-p_0" />
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (!isOwner) {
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
                                src={playlist.imageUrl || images.placeholder}
                                alt={playlist.name}
                                className="h-24 w-24 shrink-0 rounded-xl object-cover"
                            />
                            <div className="min-w-0 flex flex-col gap-1">
                                <p className="text-xs font-bold uppercase tracking-wider text-p_0">Playlist pública</p>
                                <h1 className="truncate text-2xl font-bold text-white">{playlist.name}</h1>
                                {playlist.description && (
                                    <p className="truncate text-sm text-fg_03">{playlist.description}</p>
                                )}
                                <p className="text-xs text-fg_02">
                                    Por {playlist.user?.name || 'Usuário'} • {playlistTracks.length}{' '}
                                    {playlistTracks.length === 1 ? 'faixa' : 'faixas'}
                                </p>
                            </div>
                        </div>

                        <X
                            onClick={onClose}
                            className="size-8 shrink-0 cursor-pointer rounded-full bg-p_03/75 p-1 text-white transition-all duration-150 hover:bg-p_0/50"
                        />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <button
                            type="button"
                            onClick={() => playPlaylist?.(playlist, 0)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-p_0 px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-p_01"
                        >
                            <Play className="size-4 fill-current" />
                            Tocar do início
                        </button>
                    </div>

                    <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto pr-1">
                        {playlistTracks.length === 0 ? (
                            <p className="rounded-lg bg-bg_01/60 p-6 text-center text-sm text-fg_03">
                                Esta playlist ainda está vazia.
                            </p>
                        ) : (
                            playlistTracks.map((track, index) => {
                                const isLiked = likedTrackIds.includes(track.id)
                                return (
                                    <div
                                        key={track.id}
                                        onClick={() => playPlaylist?.(playlist, index)}
                                        className="group flex cursor-pointer items-center gap-3 rounded-lg bg-bg_01/70 px-3 py-2.5 transition-colors hover:bg-p_0/20"
                                    >
                                        <span className="w-6 text-xs font-bold text-fg_03">{index + 1}</span>
                                        <img
                                            src={track.image || images.placeholder}
                                            alt={track.name}
                                            className="h-9 w-9 shrink-0 rounded object-cover"
                                        />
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

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-20 flex items-center justify-center bg-abw_0/60 backdrop-blur-md p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="barlow animate-fade-in flex w-full max-w-3xl max-h-[88vh] flex-col gap-5 overflow-y-auto rounded-xl border-2 border-p_0/50 bg-p_03/20 glass-black p-6 text-abw_1"
            >
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <h1 className="text-xl font-bold text-white">Editar playlist</h1>
                        <button
                            type="button"
                            onClick={() => playPlaylist?.(playlist, 0)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-p_0 px-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-p_01"
                        >
                            <Play className="size-4 fill-current" />
                            Tocar do início
                        </button>
                    </div>
                    <X
                        onClick={onClose}
                        className="size-8 shrink-0 cursor-pointer rounded-full bg-p_03/75 p-1 text-white transition-all duration-150 hover:bg-p_0/50"
                    />
                </div>

                <form onSubmit={handleSave} className="flex flex-col gap-5 md:flex-row">
                    <label
                        htmlFor="edit-playlist-cover"
                        className="group relative flex aspect-square w-36 shrink-0 cursor-pointer flex-col items-center justify-center self-center overflow-hidden rounded-lg border border-p_0/30 glass-p_0 transition-all duration-300 hover:bg-p_0/20 md:w-40 md:self-start"
                    >
                        {coverPreview ? (
                            <img src={coverPreview} alt="Capa da playlist" className="h-full w-full object-cover" />
                        ) : (
                            <>
                                <ImagePlus className="size-10 text-white opacity-50 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
                                <span className="mt-2 text-xs font-bold text-white opacity-50 group-hover:opacity-100">
                                    Alterar capa
                                </span>
                            </>
                        )}
                        <input
                            id="edit-playlist-cover"
                            type="file"
                            accept="image/*"
                            onChange={handleCoverChange}
                            className="hidden"
                        />
                    </label>

                    <div className="flex flex-1 flex-col gap-3">
                        <div className="flex flex-col gap-1">
                            <label htmlFor="edit-playlist-name" className="text-sm font-bold">
                                Nome da playlist
                            </label>
                            <input
                                id="edit-playlist-name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2 text-abw_1 focus:border-p_0 focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label htmlFor="edit-playlist-desc" className="text-sm font-bold">
                                Descrição
                            </label>
                            <textarea
                                id="edit-playlist-desc"
                                rows={2}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full resize-none rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2 text-abw_1 focus:border-p_0 focus:outline-none"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-sm font-bold">Visibilidade</span>
                            <VisibilityToggle
                                isPublic={isPublic}
                                onChange={setIsPublic}
                                disabled={saving}
                            />
                        </div>

                        {confirmDelete ? (
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-p_0/60 bg-p_03/30 px-3 py-2">
                                <span className="text-xs font-bold text-white">Tem certeza que deseja excluir esta playlist?</span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={() => setConfirmDelete(false)}
                                        className="cursor-pointer rounded-full border border-bg_03 px-3 py-1 text-xs font-bold text-fg_03 hover:text-white"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="button"
                                        disabled={saving}
                                        onClick={handleDeletePlaylist}
                                        className="cursor-pointer rounded-full bg-p_0 px-3 py-1 text-xs font-bold text-white hover:bg-p_01 disabled:opacity-60"
                                    >
                                        {saving ? 'Excluindo...' : 'Sim, excluir'}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-wrap items-center justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={saving}
                                    onClick={() => setConfirmDelete(true)}
                                    className="cursor-pointer rounded-full border border-p_0/50 px-4 py-2 text-sm font-bold text-p_0 transition-colors hover:bg-p_0/15 disabled:opacity-60"
                                >
                                    Excluir playlist
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="cursor-pointer rounded-full bg-p_0 px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-p_01 disabled:opacity-60"
                                >
                                    {saving ? 'Salvando...' : 'Salvar alterações'}
                                </button>
                            </div>
                        )}
                    </div>
                </form>

                <div className="flex flex-col gap-2 border-t border-bg_03 pt-4">
                    <h2 className="text-sm font-bold uppercase tracking-wide text-fg_03">
                        Faixas na playlist ({playlistTracks.length})
                    </h2>
                    {playlistTracks.length === 0 ? (
                        <p className="rounded-lg bg-bg_01/60 p-4 text-center text-sm text-fg_03">
                            Nenhuma faixa adicionada ainda. Escolha abaixo!
                        </p>
                    ) : (
                        <div className="flex max-h-44 flex-col gap-1.5 overflow-y-auto pr-1">
                            {playlistTracks.map((track, index) => {
                                const isLiked = likedTrackIds.includes(track.id)
                                return (
                                    <div
                                        key={track.id}
                                        onClick={() => playPlaylist?.(playlist, index)}
                                        className="group flex cursor-pointer items-center gap-3 rounded-lg bg-bg_01/70 px-3 py-2 transition-colors hover:bg-p_0/20"
                                    >
                                        <span className="w-5 text-xs font-bold text-fg_03">{index + 1}</span>
                                        <img
                                            src={track.image || images.placeholder}
                                            alt={track.name}
                                            className="h-9 w-9 shrink-0 rounded object-cover"
                                        />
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
                                            title="Curtir"
                                        >
                                            <Heart className={`size-4 ${isLiked ? 'fill-p_0 text-p_0' : 'text-fg_03 hover:text-white'}`} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleRemoveTrack(track.id)
                                            }}
                                            className="cursor-pointer rounded-full p-1 text-fg_03 hover:bg-white/10 hover:text-p_0"
                                            title="Remover da playlist"
                                        >
                                            <Trash2 className="size-4" />
                                        </button>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-2 border-t border-bg_03 pt-4">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="text-sm font-bold uppercase tracking-wide text-fg_03">
                            Adicionar faixas
                        </h2>
                        <div className="flex items-center gap-2 rounded-lg border border-bg_03 bg-bg_01/80 px-3 py-1.5">
                            <Search className="size-4 text-fg_03" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Filtrar faixas..."
                                className="w-44 bg-transparent text-xs text-abw_1 placeholder:text-fg_02 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex max-h-40 flex-col gap-1.5 overflow-y-auto pr-1">
                        {availableSongs.length === 0 ? (
                            <p className="py-3 text-center text-xs text-fg_03">
                                Nenhuma faixa disponível para adicionar.
                            </p>
                        ) : (
                            availableSongs.slice(0, 30).map((song) => (
                                <div
                                    key={song.id}
                                    className="flex items-center gap-3 rounded-lg bg-bg_01/50 px-3 py-1.5"
                                >
                                    <img
                                        src={song.image || images.placeholder}
                                        alt={song.name}
                                        className="h-8 w-8 shrink-0 rounded object-cover"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-white">{song.name}</p>
                                        <p className="truncate text-xs text-fg_03">{song.desc}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleAddTrack(song.id)}
                                        className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-p_0/20 px-3 py-1 text-xs font-bold text-p_0 transition-colors hover:bg-p_0 hover:text-white"
                                    >
                                        <Plus className="size-3.5" />
                                        Adicionar
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

function PlaylistEditModal() {
    const { editingPlaylistId, setEditingPlaylistId } = useUIContext()
    const { playlists = [] } = usePlayerContext()

    if (!editingPlaylistId) return null

    const playlist = playlists.find((p) => p.id === editingPlaylistId)
    if (!playlist) return null

    return (
        <PlaylistEditContent
            key={playlist.id}
            playlist={playlist}
            onClose={() => setEditingPlaylistId(null)}
        />
    )
}

export default PlaylistEditModal
