import React from 'react'
import { toast } from 'sonner'
import { X, Trash2, Upload, Play, Music, Heart } from 'lucide-react'
import { useUIContext } from '../Contexts/UI/UIContext'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import { apiRequest, getAudioDuration, formatDuration } from '../../services/api'
import ArtistSelectDropdown from './ArtistSelectDropdown'
import VisibilityToggle from './VisibilityToggle'

function TrackEditContent({ track, artists, currentUser, isLiked, onToggleLike, onClose, onSaved, onPlay }) {
    const isOwner = Boolean(currentUser?.id && (!track.uploadedById || track.uploadedById === currentUser.id))
    const [title, setTitle] = React.useState(track.name || '')
    const [coverFile, setCoverFile] = React.useState(null)
    const [coverPreview, setCoverPreview] = React.useState(track.image || '')
    const [audioFile, setAudioFile] = React.useState(null)
    const [duration, setDuration] = React.useState(track.duration || 0)
    const [selectedArtistIds, setSelectedArtistIds] = React.useState(
        () => (track.artists || []).map((a) => a.id)
    )
    const [accentColor, setAccentColor] = React.useState(track.accentColor || '#FF0666')
    const [isPublic, setIsPublic] = React.useState(track.isPublic !== false)
    const [submitting, setSubmitting] = React.useState(false)
    const [confirmDelete, setConfirmDelete] = React.useState(false)
    const [deleting, setDeleting] = React.useState(false)
    const objectUrlRef = React.useRef(null)

    React.useEffect(() => {
        return () => {
            if (objectUrlRef.current) {
                URL.revokeObjectURL(objectUrlRef.current)
            }
        }
    }, [])

    const availableArtists = (artists || []).filter(
        (artist) => !selectedArtistIds.includes(artist.id)
    )

    const selectedArtists = selectedArtistIds
        .map((id) => (artists || []).find((artist) => artist.id === id))
        .filter(Boolean)

    const handleCoverChange = (e) => {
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

    const handleAudioChange = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        setAudioFile(file)
        try {
            const detectedDuration = await getAudioDuration(file)
            if (detectedDuration > 0) {
                setDuration(detectedDuration)
            }
        } catch {
            // mantém duração atual caso não consiga extrair do arquivo
        }
    }

    const handleAddArtist = (artistName) => {
        const found = (artists || []).find((artist) => artist.name === artistName)
        if (found && !selectedArtistIds.includes(found.id)) {
            setSelectedArtistIds((prev) => [...prev, found.id])
        }
    }

    const handleRemoveArtist = (artistId) => {
        setSelectedArtistIds((prev) => prev.filter((id) => id !== artistId))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!isOwner) return

        if (!title.trim()) {
            toast.error('Informe o nome da faixa.')
            return
        }

        const formData = new FormData()
        formData.append('name', title.trim())
        formData.append('duration', String(duration || 0))
        formData.append('accentColor', accentColor || '#FF0666')
        formData.append('isPublic', String(isPublic))
        formData.append('artistIds', JSON.stringify(selectedArtistIds))

        if (coverFile) {
            formData.append('cover', coverFile)
        }
        if (audioFile) {
            formData.append('audio', audioFile)
        }

        try {
            setSubmitting(true)
            await apiRequest(`/tracks/${track.id}`, {
                method: 'PUT',
                body: formData,
            })
            toast.success('Faixa atualizada!')
            await onSaved?.()
            onClose()
        } catch (err) {
            toast.error(err.message || 'Erro ao atualizar faixa.')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async () => {
        try {
            setDeleting(true)
            await apiRequest(`/tracks/${track.id}`, { method: 'DELETE' })
            toast.success('Faixa excluída!')
            await onSaved?.()
            onClose()
        } catch (err) {
            toast.error(err.message || 'Erro ao excluir faixa.')
        } finally {
            setDeleting(false)
        }
    }

    if (!isOwner) {
        return (
            <div
                onClick={onClose}
                className="fixed inset-0 z-20 flex items-center justify-center bg-abw_0/60 backdrop-blur-md p-4 font-barlow text-fg_01"
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    className="relative flex w-full max-w-lg flex-col gap-5 rounded-xl bg-glass-black border border-p_01/40 p-6 shadow-2xl"
                >
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4 min-w-0">
                            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-p_01/40 bg-bg_03/60">
                                {coverPreview ? (
                                    <img
                                        src={coverPreview}
                                        alt={track.name}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <Music className="size-8 text-p_0" />
                                )}
                            </div>
                            <div className="min-w-0 flex flex-col gap-1">
                                <p className="text-xs font-bold uppercase tracking-wider text-p_0">Faixa pública</p>
                                <h2 className="truncate text-2xl font-bold text-white">{track.name}</h2>
                                <p className="truncate text-sm text-fg_03">{track.desc}</p>
                                <p className="text-xs text-fg_02">Duração: {formatDuration(duration)}</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Fechar"
                            className="rounded-lg p-1.5 text-fg_03 hover:bg-p_0/20 hover:text-white transition-colors"
                        >
                            <X className="size-5" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between border-t border-p_01/30 pt-4">
                        <button
                            type="button"
                            onClick={() => onPlay?.()}
                            className="flex cursor-pointer items-center gap-2 rounded-full bg-p_0 px-6 py-2 text-sm font-bold text-white hover:bg-p_01 transition-colors"
                        >
                            <Play className="size-4 fill-current" />
                            <span>Tocar</span>
                        </button>

                        <button
                            type="button"
                            onClick={onToggleLike}
                            title={isLiked ? 'Descurtir' : 'Curtir'}
                            className="flex cursor-pointer items-center gap-2 rounded-full border border-p_01/40 px-4 py-2 text-sm font-bold text-white hover:bg-p_0/20 transition-colors"
                        >
                            <Heart className={`size-4 ${isLiked ? 'fill-p_0 text-p_0' : 'text-fg_03'}`} />
                            <span>{isLiked ? 'Curtida' : 'Curtir'}</span>
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-20 flex items-center justify-center bg-abw_0/60 backdrop-blur-md p-4 font-barlow text-fg_01"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex w-full max-w-2xl flex-col gap-5 rounded-xl bg-glass-black border border-p_01/40 p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
                <div className="flex items-center justify-between border-b border-p_01/30 pb-3">
                    <div>
                        <h2 className="text-xl font-bold text-white">Editar faixa avulsa</h2>
                        <p className="text-xs text-fg_03">
                            Duração: {formatDuration(duration)}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => onPlay?.()}
                            className="flex items-center gap-1.5 rounded-lg bg-p_0 px-3 py-1.5 text-sm font-bold text-white hover:bg-p_01 transition-colors"
                        >
                            <Play className="size-4 fill-current" />
                            <span>Tocar</span>
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Fechar"
                            className="rounded-lg p-1.5 text-fg_03 hover:bg-p_0/20 hover:text-white transition-colors"
                        >
                            <X className="size-5" />
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <label
                            htmlFor="edit-track-cover"
                            className="group relative flex h-36 w-36 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-p_01/60 bg-bg_03/60 hover:border-p_0 transition-colors"
                        >
                            {coverPreview ? (
                                <img
                                    src={coverPreview}
                                    alt={title || 'Capa da faixa'}
                                    className="h-full w-full object-cover group-hover:brightness-75 transition-all"
                                />
                            ) : (
                                <div className="flex flex-col items-center gap-1 text-fg_03">
                                    <Music className="size-8 text-p_0" />
                                    <span className="text-xs">Capa</span>
                                </div>
                            )}
                            <span className="absolute inset-0 flex items-center justify-center bg-abw_0/50 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                Alterar capa
                            </span>
                            <input
                                id="edit-track-cover"
                                type="file"
                                accept="image/*"
                                onChange={handleCoverChange}
                                className="hidden"
                            />
                        </label>

                        <div className="flex flex-1 flex-col gap-3">
                            <div className="flex flex-col gap-1">
                                <label htmlFor="edit-track-name" className="text-sm font-semibold text-fg_03">
                                    Nome da faixa
                                </label>
                                <input
                                    id="edit-track-name"
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Digite o nome da faixa..."
                                    className="w-full rounded-lg border border-p_01/40 bg-bg_03/70 px-3 py-2 text-sm text-white placeholder:text-fg_03/60 focus:border-p_0 focus:outline-none"
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold text-fg_03">
                                    Arquivo de áudio (opcional)
                                </label>
                                <label
                                    htmlFor="edit-track-audio"
                                    className="flex cursor-pointer items-center justify-between rounded-lg border border-p_01/40 bg-bg_03/70 px-3 py-2 text-sm text-fg_01 hover:border-p_0 transition-colors"
                                >
                                    <span className="truncate">
                                        {audioFile ? audioFile.name : 'Substituir arquivo de áudio...'}
                                    </span>
                                    <Upload className="size-4 shrink-0 text-p_0" />
                                    <input
                                        id="edit-track-audio"
                                        type="file"
                                        accept="audio/*"
                                        onChange={handleAudioChange}
                                        className="hidden"
                                    />
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="edit-track-artist" className="text-sm font-semibold text-fg_03">
                            Artistas
                        </label>

                        {selectedArtists.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {selectedArtists.map((artist) => (
                                    <span
                                        key={artist.id}
                                        className="flex items-center gap-1.5 rounded-full bg-p_0/25 border border-p_0/50 px-3 py-1 text-xs font-semibold text-white"
                                    >
                                        <span>{artist.name}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveArtist(artist.id)}
                                            aria-label={`Remover ${artist.name}`}
                                            className="rounded-full p-0.5 text-fg_03 hover:bg-p_0 hover:text-white transition-colors"
                                        >
                                            <X className="size-3" />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}

                        <ArtistSelectDropdown
                            id="edit-track-artist"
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

                    <div className="flex flex-col gap-1">
                        <label htmlFor="edit-track-accent" className="text-sm font-semibold text-fg_03">
                            Cor de destaque
                        </label>
                        <div className="flex items-center gap-3">
                            <input
                                id="edit-track-accent"
                                type="color"
                                value={accentColor}
                                onChange={(e) => setAccentColor(e.target.value)}
                                className="h-9 w-12 cursor-pointer rounded border border-p_01/40 bg-transparent p-0.5"
                            />
                            <input
                                type="text"
                                value={accentColor}
                                onChange={(e) => setAccentColor(e.target.value)}
                                placeholder="#FF0666"
                                className="w-32 rounded-lg border border-p_01/40 bg-bg_03/70 px-3 py-1.5 text-sm text-white focus:border-p_0 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold text-fg_03">Visibilidade</span>
                        <VisibilityToggle
                            isPublic={isPublic}
                            onChange={setIsPublic}
                            disabled={submitting || deleting}
                        />
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-p_01/30 pt-4">
                        {!confirmDelete ? (
                            <button
                                type="button"
                                onClick={() => setConfirmDelete(true)}
                                disabled={deleting || submitting}
                                className="flex items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/15 px-3 py-2 text-sm font-semibold text-red-300 hover:bg-red-500/30 transition-colors disabled:opacity-50"
                            >
                                <Trash2 className="size-4" />
                                <span>Excluir faixa</span>
                            </button>
                        ) : (
                            <div className="flex items-center gap-2 rounded-lg border border-red-500/50 bg-red-500/15 px-3 py-1.5">
                                <span className="text-xs font-bold text-red-200">Tem certeza?</span>
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="rounded bg-red-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-red-500 transition-colors disabled:opacity-50"
                                >
                                    {deleting ? 'Excluindo...' : 'Sim, excluir'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setConfirmDelete(false)}
                                    disabled={deleting}
                                    className="rounded bg-bg_03 px-2.5 py-1 text-xs font-semibold text-fg_01 hover:bg-p_03/60 transition-colors"
                                >
                                    Cancelar
                                </button>
                            </div>
                        )}

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={submitting || deleting}
                                className="rounded-lg border border-p_01/40 px-4 py-2 text-sm font-semibold text-fg_03 hover:bg-p_03/40 hover:text-white transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                disabled={submitting || deleting}
                                className="rounded-lg bg-p_0 px-4 py-2 text-sm font-bold text-white hover:bg-p_01 transition-colors disabled:opacity-50"
                            >
                                {submitting ? 'Salvando...' : 'Salvar alterações'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

function TrackEditModal() {
    const { editingTrackId, setEditingTrackId } = useUIContext()
    const {
        currentUser,
        songs,
        artists,
        likedTrackIds = [],
        toggleLikeTrack,
        refreshLibrary,
        playTrackById,
    } = usePlayerContext()

    if (!editingTrackId) return null

    const track = songs.find((s) => s.id === editingTrackId)
    if (!track) return null

    return (
        <TrackEditContent
            key={track.id}
            track={track}
            artists={artists}
            currentUser={currentUser}
            isLiked={likedTrackIds.includes(track.id)}
            onToggleLike={() => toggleLikeTrack?.(track.id)}
            onClose={() => setEditingTrackId(null)}
            onSaved={refreshLibrary}
            onPlay={() => playTrackById?.(track.id)}
        />
    )
}

export default TrackEditModal
