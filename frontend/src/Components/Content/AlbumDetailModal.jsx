import React from 'react'
import { ArrowDown, ArrowUp, Heart, ImagePlus, Play, Plus, Save, Trash2, X } from 'lucide-react'
import { toast } from 'sonner'
import { useUIContext } from '../Contexts/UI/UIContext'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import { apiRequest, formatDateBR, formatDuration, getAudioDuration } from '../../services/api'
import { images } from '../../assets/js/assets'
import ArtistSelectDropdown from './ArtistSelectDropdown'
import VisibilityToggle from './VisibilityToggle'
import AddTrackToPlaylistButton from './AddTrackToPlaylistButton'

const EMPTY_TRACKS = []

function AlbumDetailContent({ album, onClose }) {
    const {
        currentUser,
        artists = [],
        likedTrackIds = [],
        toggleLikeTrack,
        playAlbum,
        refreshLibrary,
    } = usePlayerContext()

    const isOwner = Boolean(currentUser?.id && (!album.uploadedById || album.uploadedById === currentUser.id))
    const albumTracks = album.tracks || EMPTY_TRACKS

    const [name, setName] = React.useState(album.name || '')
    const [accentColor, setAccentColor] = React.useState(album.accentColor || '#5C0225')
    const [isPublic, setIsPublic] = React.useState(album.isPublic !== false)
    const [selectedArtistIds, setSelectedArtistIds] = React.useState(
        () => (album.artists || []).map((a) => a.id)
    )
    const [coverFile, setCoverFile] = React.useState(null)
    const [coverPreview, setCoverPreview] = React.useState(album.image || album.imageUrl || '')
    const [saving, setSaving] = React.useState(false)
    const [uploadingTracks, setUploadingTracks] = React.useState(false)
    const [confirmDelete, setConfirmDelete] = React.useState(false)
    const [deleting, setDeleting] = React.useState(false)
    const [editableTracks, setEditableTracks] = React.useState(() => albumTracks)
    const [savingTrackList, setSavingTrackList] = React.useState(false)
    const objectUrlRef = React.useRef(null)

    React.useEffect(() => {
        return () => {
            if (objectUrlRef.current) {
                URL.revokeObjectURL(objectUrlRef.current)
            }
        }
    }, [])

    const availableArtists = artists.filter(
        (artist) => !selectedArtistIds.includes(artist.id)
    )

    const selectedArtists = selectedArtistIds
        .map((id) => artists.find((artist) => artist.id === id))
        .filter(Boolean)

    function handleCoverChange(e) {
        const file = e.target.files?.[0]
        if (!file) return

        if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current)
        }
        const previewUrl = URL.createObjectURL(file)
        objectUrlRef.current = previewUrl
        setCoverFile(file)
        setCoverPreview(previewUrl)
    }

    function handleAddArtist(artistName) {
        const found = artists.find((artist) => artist.name === artistName)
        if (found && !selectedArtistIds.includes(found.id)) {
            setSelectedArtistIds((prev) => [...prev, found.id])
        }
    }

    function handleRemoveArtist(artistId) {
        setSelectedArtistIds((prev) => prev.filter((id) => id !== artistId))
    }

    async function handleSave(e) {
        e.preventDefault()
        if (!isOwner || saving || deleting) return

        if (!name.trim()) {
            toast.error('Dê um nome para o álbum.')
            return
        }

        setSaving(true)
        try {
            const formData = new FormData()
            formData.append('name', name.trim())
            formData.append('accentColor', accentColor || '#5C0225')
            formData.append('isPublic', String(isPublic))
            formData.append('artistIds', JSON.stringify(selectedArtistIds))
            if (coverFile) {
                formData.append('cover', coverFile)
            }

            await apiRequest(`/albums/${album.id}`, {
                method: 'PUT',
                body: formData,
            })
            await refreshLibrary?.()
            setCoverFile(null)
            toast.success('Álbum atualizado!')
        } catch (err) {
            toast.error(err.message || 'Erro ao atualizar álbum.')
        } finally {
            setSaving(false)
        }
    }

    async function handleDeleteAlbum() {
        if (!isOwner || deleting) return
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

    async function handleAddTracks(e) {
        const files = Array.from(e.target.files || [])
        e.target.value = ''
        if (!files.length || !isOwner || uploadingTracks) return

        setUploadingTracks(true)
        let addedCount = 0
        try {
            for (const file of files) {
                let duration = 0
                try {
                    duration = await getAudioDuration(file)
                } catch {
                    duration = 0
                }
                const trackName = file.name.replace(/\.[^/.]+$/, '').trim() || 'Faixa sem título'
                const formData = new FormData()
                formData.append('name', trackName)
                formData.append('audio', file)
                formData.append('duration', String(duration || 0))
                formData.append('albumId', String(album.id))
                formData.append('isPublic', String(isPublic))
                formData.append('artistIds', JSON.stringify(selectedArtistIds))

                await apiRequest('/tracks', {
                    method: 'POST',
                    body: formData,
                })
                addedCount += 1
            }

            await refreshLibrary?.()
            toast.success(
                addedCount === 1
                    ? 'Faixa adicionada ao álbum!'
                    : `${addedCount} faixas adicionadas ao álbum!`
            )
        } catch (err) {
            if (addedCount > 0) {
                await refreshLibrary?.()
            }
            toast.error(err.message || 'Erro ao adicionar faixas ao álbum.')
        } finally {
            setUploadingTracks(false)
        }
    }

    async function handleRemoveTrack(trackId) {
        if (!isOwner) return
        try {
            await apiRequest(`/tracks/${trackId}`, { method: 'DELETE' })
            await refreshLibrary?.()
            toast.success('Faixa removida do álbum.')
        } catch (err) {
            toast.error(err.message || 'Erro ao remover faixa do álbum.')
        }
    }

    function handleTrackNameChange(trackId, value) {
        setEditableTracks((prev) => prev.map((track) => (
            track.id === trackId ? { ...track, name: value } : track
        )))
    }

    function handleMoveTrack(index, direction) {
        const targetIndex = index + direction
        if (targetIndex < 0 || targetIndex >= editableTracks.length) return

        setEditableTracks((prev) => {
            const next = [...prev]
            const currentTrack = next[index]
            next[index] = next[targetIndex]
            next[targetIndex] = currentTrack
            return next
        })
    }

    async function handleSaveTrackList() {
        if (!isOwner || savingTrackList || editableTracks.length === 0) return

        if (editableTracks.some((track) => !track.name.trim())) {
            toast.error('O nome de cada faixa precisa ser preenchido.')
            return
        }

        setSavingTrackList(true)
        try {
            await apiRequest(`/albums/${album.id}/tracks`, {
                method: 'PUT',
                body: {
                    tracks: editableTracks.map((track) => ({
                        id: track.id,
                        name: track.name.trim(),
                    })),
                },
            })
            await refreshLibrary?.()
            toast.success('Nomes e ordem das faixas atualizados!')
        } catch (err) {
            toast.error(err.message || 'Erro ao atualizar as faixas do álbum.')
        } finally {
            setSavingTrackList(false)
        }
    }

    const trackListChanged = editableTracks.length !== albumTracks.length || editableTracks.some((track, index) => (
        track.id !== albumTracks[index]?.id || track.name !== albumTracks[index]?.name
    ))

    if (!isOwner) {
        return (
            <div
                onClick={onClose}
                className="fixed inset-0 z-20 flex items-center justify-center bg-abw_0/60 backdrop-blur-md p-4"
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    className="barlow animate-fade-in flex w-full max-w-2xl max-h-[85vh] flex-col gap-5 overflow-hidden rounded-xl glass-2 glass-p_0/50 bg-p_03/20 glass-black p-6 text-abw_1"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4 min-w-0">
                            <img
                                src={album.image || images.placeholder}
                                alt={album.name}
                                className="h-24 w-24 shrink-0 rounded-xl object-cover"
                            />
                            <div className="min-w-0">
                                <p className="text-xs font-bold uppercase tracking-wider text-p_0">Álbum público</p>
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

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                            type="button"
                            onClick={() => playAlbum?.(album, 0)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-p_0 px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-p_01"
                        >
                            <Play className="size-4 fill-current" />
                            Tocar do início
                        </button>
                    </div>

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
                                        <span className="w-12 shrink-0 text-right text-xs tabular-nums text-fg_03">
                                            {track.durationFormatted || formatDuration(track.duration)}
                                        </span>
                                        <AddTrackToPlaylistButton trackId={track.id} />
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
                className="barlow animate-fade-in flex w-full max-w-3xl max-h-[88vh] flex-col gap-5 overflow-y-auto rounded-xl glass-2 glass-p_0/50 bg-p_03/20 glass-black p-6 text-abw_1"
            >
                <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                        <div>
                            <h1 className="text-xl font-bold text-white">Editar álbum</h1>
                            {album.createdAt && (
                                <p className="text-xs text-fg_02">
                                    Adicionado em {formatDateBR(album.createdAt)} • {albumTracks.length}{' '}
                                    {albumTracks.length === 1 ? 'faixa' : 'faixas'}
                                </p>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => playAlbum?.(album, 0)}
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

                <form onSubmit={handleSave} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-5 md:flex-row">
                        <label
                            htmlFor="edit-album-cover"
                            className="group relative flex aspect-square w-36 shrink-0 cursor-pointer flex-col items-center justify-center self-center overflow-hidden rounded-lg border glass-p_0/30 glass-p_0 transition-all duration-300 hover:bg-p_0/20 md:w-40 md:self-start"
                        >
                            {coverPreview ? (
                                <img
                                    src={coverPreview}
                                    alt={name || 'Capa do álbum'}
                                    className="h-full w-full object-cover transition-all group-hover:brightness-75"
                                />
                            ) : (
                                <>
                                    <ImagePlus className="size-10 text-white opacity-50 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
                                    <span className="mt-2 text-xs font-bold text-white opacity-50 group-hover:opacity-100">
                                        Alterar capa
                                    </span>
                                </>
                            )}
                            <span className="absolute inset-0 flex items-center justify-center bg-abw_0/50 text-xs font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">
                                Alterar capa
                            </span>
                            <input
                                id="edit-album-cover"
                                type="file"
                                accept="image/*"
                                onChange={handleCoverChange}
                                className="hidden"
                            />
                        </label>

                        <div className="flex flex-1 flex-col gap-3">
                            <div className="flex flex-col gap-1">
                                <label htmlFor="edit-album-name" className="text-sm font-bold">
                                    Nome do álbum
                                </label>
                                <input
                                    id="edit-album-name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Digite o nome do álbum..."
                                    className="w-full rounded-lg border glass-bg_03 bg-bg_01/80 px-4 py-2 text-abw_1 focus:glass-p_0 focus:outline-none"
                                />
                            </div>

                            <div className="flex flex-wrap items-end justify-between gap-4">
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="edit-album-accent" className="text-sm font-bold">
                                        Cor de destaque
                                    </label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            id="edit-album-accent"
                                            type="color"
                                            value={accentColor}
                                            onChange={(e) => setAccentColor(e.target.value)}
                                            className="h-9 w-12 cursor-pointer rounded border border-bg_03 bg-transparent p-0.5"
                                        />
                                        <input
                                            type="text"
                                            value={accentColor}
                                            onChange={(e) => setAccentColor(e.target.value)}
                                            placeholder="#5C0225"
                                            className="w-28 rounded-lg border border-bg_03 bg-bg_01/80 px-3 py-1.5 text-sm text-abw_1 focus:glass-p_0 focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <span className="text-sm font-bold">Visibilidade</span>
                                    <VisibilityToggle
                                        isPublic={isPublic}
                                        onChange={setIsPublic}
                                        disabled={saving || deleting}
                                        masculine
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="edit-album-artist" className="text-sm font-bold">
                            Artistas
                        </label>

                        {selectedArtists.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {selectedArtists.map((artist) => (
                                    <span
                                        key={artist.id}
                                        className="flex items-center gap-1.5 rounded-full border glass-p_0/50 bg-p_0/25 px-3 py-1 text-xs font-semibold text-white"
                                    >
                                        <span>{artist.name}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveArtist(artist.id)}
                                            aria-label={`Remover ${artist.name}`}
                                            className="cursor-pointer rounded-full p-0.5 text-fg_03 transition-colors hover:bg-p_0 hover:text-white"
                                        >
                                            <X className="size-3" />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}

                        <ArtistSelectDropdown
                            id="edit-album-artist"
                            value=""
                            onChange={handleAddArtist}
                            artists={availableArtists}
                            placeholder={
                                availableArtists.length > 0
                                    ? 'Adicionar artista...'
                                    : 'Todos os artistas já foram adicionados'
                            }
                        />
                    </div>

                    {confirmDelete ? (
                        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border glass-p_0/60 bg-p_03/30 px-4 py-3">
                            <span className="text-sm font-bold text-white">
                                Tem certeza? Isso excluirá o álbum, todas as faixas e os arquivos do servidor.
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={deleting}
                                    onClick={() => setConfirmDelete(false)}
                                    className="cursor-pointer rounded-full border glass-bg_03 px-4 py-1.5 text-xs font-bold text-fg_03 hover:text-white"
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
                        <div className="flex flex-wrap items-center justify-end gap-3">
                            <button
                                type="button"
                                disabled={saving || deleting}
                                onClick={() => setConfirmDelete(true)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border glass-p_0/50 px-4 py-2 text-sm font-bold text-p_0 transition-colors hover:bg-p_0/15 disabled:opacity-60"
                            >
                                <Trash2 className="size-4" />
                                Excluir álbum
                            </button>
                            <button
                                type="submit"
                                disabled={saving || deleting}
                                className="cursor-pointer rounded-full bg-p_0 px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-p_01 disabled:opacity-60"
                            >
                                {saving ? 'Salvando...' : 'Salvar alterações'}
                            </button>
                        </div>
                    )}
                </form>

                <div className="flex flex-col gap-2 border-t border-bg_03 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-sm font-bold uppercase tracking-wide text-fg_03">
                            Faixas do álbum ({albumTracks.length})
                        </h2>
                        <label
                            htmlFor="add-album-tracks"
                            className={`inline-flex items-center gap-1.5 rounded-full bg-p_0/20 px-3.5 py-1.5 text-xs font-bold text-p_0 transition-colors hover:bg-p_0 hover:text-white ${
                                uploadingTracks ? 'cursor-wait opacity-60' : 'cursor-pointer'
                            }`}
                        >
                            <Plus className="size-3.5" />
                            {uploadingTracks ? 'Enviando faixas...' : 'Adicionar faixas'}
                            <input
                                id="add-album-tracks"
                                type="file"
                                accept="audio/*"
                                multiple
                                disabled={uploadingTracks}
                                onChange={handleAddTracks}
                                className="hidden"
                            />
                        </label>
                    </div>

                    {albumTracks.length === 0 ? (
                        <p className="rounded-lg bg-bg_01/60 p-4 text-center text-sm text-fg_03">
                            Nenhuma faixa encontrada neste álbum. Adicione faixas acima!
                        </p>
                    ) : (
                        <div className="flex max-h-72 flex-col gap-1.5 overflow-y-auto pr-1">
                            {editableTracks.map((track, index) => {
                                const isLiked = likedTrackIds.includes(track.id)
                                return (
                                    <div
                                        key={track.id}
                                        onClick={() => playAlbum?.({ ...album, tracks: editableTracks }, index)}
                                        className="group flex items-center gap-2 rounded-lg bg-bg_01/70 px-3 py-2 transition-colors hover:bg-p_0/20 sm:gap-3"
                                    >
                                        <span className="w-5 text-xs font-bold text-fg_03">{index + 1}</span>
                                        <div className="min-w-0 flex-1" onClick={(e) => e.stopPropagation()}>
                                            <input
                                                aria-label={`Nome da faixa ${index + 1}`}
                                                type="text"
                                                value={track.name}
                                                onChange={(e) => handleTrackNameChange(track.id, e.target.value)}
                                                className="w-full min-w-0 rounded bg-transparent px-1 py-0.5 text-sm font-bold text-white outline-none focus:bg-bg_03"
                                            />
                                            <p className="truncate text-xs text-fg_03">{track.desc}</p>
                                        </div>
                                        <span className="hidden shrink-0 text-xs text-fg_03 sm:block">
                                            {track.durationFormatted || formatDuration(track.duration)}
                                        </span>
                                        <div className="flex shrink-0 items-center gap-0.5" onClick={(e) => e.stopPropagation()}>
                                            <button
                                                type="button"
                                                onClick={() => handleMoveTrack(index, -1)}
                                                disabled={index === 0 || savingTrackList}
                                                aria-label={`Mover ${track.name} para cima`}
                                                title="Mover para cima"
                                                className="cursor-pointer rounded p-1 text-fg_03 hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                                            >
                                                <ArrowUp className="size-4" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleMoveTrack(index, 1)}
                                                disabled={index === editableTracks.length - 1 || savingTrackList}
                                                aria-label={`Mover ${track.name} para baixo`}
                                                title="Mover para baixo"
                                                className="cursor-pointer rounded p-1 text-fg_03 hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                                            >
                                                <ArrowDown className="size-4" />
                                            </button>
                                        </div>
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
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                handleRemoveTrack(track.id)
                                            }}
                                            className="cursor-pointer rounded-full p-1 text-fg_03 hover:bg-white/10 hover:text-p_0"
                                            title="Remover faixa do álbum"
                                        >
                                            <Trash2 className="size-4" />
                                        </button>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                    {editableTracks.length > 0 && (
                        <div className="flex justify-end pt-1">
                            <button
                                type="button"
                                onClick={handleSaveTrackList}
                                disabled={!trackListChanged || savingTrackList || deleting}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-p_0 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-p_01 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Save className="size-3.5" />
                                {savingTrackList ? 'Salvando faixas...' : 'Salvar nomes e ordem'}
                            </button>
                        </div>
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
    const tracksKey = JSON.stringify((album.tracks || []).map(({ id, name }) => [id, name]))

    return (
        <AlbumDetailContent
            key={`${album.id}-${tracksKey}`}
            album={album}
            onClose={() => setViewingAlbumId(null)}
        />
    )
}

export default AlbumDetailModal
