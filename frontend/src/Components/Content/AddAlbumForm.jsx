import React from 'react'
import { AudioLines, ImagePlus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { apiRequest, getAudioDuration } from '../../services/api'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import ArtistSelectDropdown from './ArtistSelectDropdown'
import VisibilityToggle from './VisibilityToggle'

function AddAlbumForm({ onClose }) {
    const { artists = [], refreshLibrary } = usePlayerContext()
    const [title, setTitle] = React.useState('')
    const [artist, setArtist] = React.useState('')
    const [releaseYear, setReleaseYear] = React.useState(String(new Date().getFullYear()))
    const [accentColor, setAccentColor] = React.useState('#5C0225')
    const [isPublic, setIsPublic] = React.useState(true)
    const [coverFile, setCoverFile] = React.useState(null)
    const [coverPreview, setCoverPreview] = React.useState('')
    const [tracks, setTracks] = React.useState([])
    const [error, setError] = React.useState('')
    const [submitting, setSubmitting] = React.useState(false)

    React.useEffect(() => {
        return () => {
            if (coverPreview) URL.revokeObjectURL(coverPreview)
        }
    }, [coverPreview])

    function handleCoverChange(e) {
        const file = e.target.files?.[0]
        if (!file) return

        setCoverFile(file)
        setCoverPreview(URL.createObjectURL(file))
    }

    function handleTracksChange(e) {
        const files = Array.from(e.target.files || [])
        if (files.length === 0) return

        const newTracks = files.map((file, index) => ({
            id: `${file.name}-${Date.now()}-${index}`,
            title: file.name.replace(/\.[^/.]+$/, ''),
            file,
        }))

        setTracks((prev) => [...prev, ...newTracks])
        e.target.value = ''
    }

    function handleTrackTitleChange(id, newTitle) {
        setTracks((prev) =>
            prev.map((track) => (track.id === id ? { ...track, title: newTitle } : track))
        )
    }

    function handleRemoveTrack(id) {
        setTracks((prev) => prev.filter((track) => track.id !== id))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (submitting) return
        setError('')

        if (!title.trim()) {
            setError('Preencha o nome do álbum.')
            return
        }

        if (tracks.length === 0) {
            setError('Adicione pelo menos uma faixa ao álbum.')
            return
        }

        setSubmitting(true)
        try {
            const selectedArtist = artists.find((a) => a.name === artist)
            const albumFormData = new FormData()
            albumFormData.append('name', title.trim())
            albumFormData.append('isPublic', String(isPublic))
            albumFormData.append('accentColor', accentColor)
            if (coverFile) albumFormData.append('cover', coverFile)
            if (selectedArtist?.id) albumFormData.append('artistIds', JSON.stringify([selectedArtist.id]))

            const { album } = await apiRequest('/albums', { method: 'POST', body: albumFormData })

            for (const track of tracks) {
                const duration = await getAudioDuration(track.file)
                const trackFormData = new FormData()
                trackFormData.append('name', track.title.trim() || track.file.name)
                trackFormData.append('audio', track.file)
                trackFormData.append('isPublic', String(isPublic))
                trackFormData.append('accentColor', accentColor)
                if (duration > 0) trackFormData.append('duration', String(duration))
                trackFormData.append('albumId', String(album.id))
                if (selectedArtist?.id) trackFormData.append('artistIds', JSON.stringify([selectedArtist.id]))

                await apiRequest('/tracks', { method: 'POST', body: trackFormData })
            }

            await refreshLibrary?.()
            toast.success('Álbum e faixas adicionados!')

            setTitle('')
            setArtist('')
            setReleaseYear(String(new Date().getFullYear()))
            setAccentColor('#5C0225')
            setIsPublic(true)
            setCoverFile(null)
            setCoverPreview('')
            setTracks([])
            onClose()
        } catch (err) {
            setError(err.message || 'Erro ao adicionar álbum.')
            toast.error(err.message || 'Erro ao adicionar álbum.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5 p-4 md:p-6">
            <div className="flex flex-col gap-5 md:flex-row">
                <label
                    htmlFor="album-cover"
                    className="group relative flex aspect-square w-36 shrink-0 cursor-pointer flex-col items-center justify-center self-center overflow-hidden rounded-lg border border-p_0/30 glass-p_0 transition-all duration-300 hover:bg-p_0/20 md:w-44 md:self-start"
                >
                    {coverPreview ? (
                        <img src={coverPreview} alt="Prévia da capa" className="h-full w-full object-cover" />
                    ) : (
                        <>
                            <ImagePlus className="size-10 text-white opacity-50 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
                            <span className="mt-2 text-sm font-bold text-white opacity-50 transition-opacity duration-300 group-hover:opacity-100">
                                Capa do álbum
                            </span>
                        </>
                    )}
                    <input
                        id="album-cover"
                        type="file"
                        accept="image/*"
                        onChange={handleCoverChange}
                        className="hidden"
                    />
                </label>

                <div className="flex flex-1 flex-col gap-3">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="album-title" className="text-sm font-bold text-abw_1">
                            Nome do álbum
                        </label>
                        <input
                            id="album-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Insira o nome do álbum"
                            className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="flex flex-1 flex-col gap-1">
                            <label htmlFor="album-artist" className="text-sm font-bold text-abw_1">
                                Artista
                            </label>
                            <ArtistSelectDropdown
                                id="album-artist"
                                value={artist}
                                onChange={setArtist}
                                artists={artists}
                                placeholder="Selecione um artista"
                            />
                        </div>

                        <div className="flex w-full flex-col gap-1 sm:w-28">
                            <label htmlFor="album-year" className="text-sm font-bold text-abw_1">
                                Ano
                            </label>
                            <input
                                id="album-year"
                                type="number"
                                value={releaseYear}
                                onChange={(e) => setReleaseYear(e.target.value)}
                                className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <label htmlFor="album-accent" className="text-sm font-bold text-abw_1">
                        Cor de destaque
                    </label>
                    <div className="flex items-center gap-2">
                        <input
                            id="album-accent"
                            type="color"
                            value={accentColor}
                            onChange={(e) => setAccentColor(e.target.value)}
                            disabled={submitting}
                            className="h-9 w-12 cursor-pointer rounded border border-bg_03 bg-transparent p-0.5"
                        />
                        <input
                            type="text"
                            value={accentColor}
                            onChange={(e) => setAccentColor(e.target.value)}
                            disabled={submitting}
                            aria-label="Código hexadecimal da cor de destaque"
                            className="w-28 rounded-lg border border-bg_03 bg-bg_01/80 px-3 py-1.5 text-sm text-abw_1 focus:border-p_0 focus:outline-none"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-1.5">
                <span className="text-sm font-bold text-abw_1">Visibilidade do álbum</span>
                <VisibilityToggle
                    isPublic={isPublic}
                    onChange={setIsPublic}
                    disabled={submitting}
                    masculine
                />
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="album-tracks"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-p_0/50 bg-bg_01/80 px-4 py-2.5 text-sm font-semibold text-abw_1 transition-colors hover:border-p_0 hover:bg-p_0/10"
                >
                    <AudioLines className="size-5 text-p_0" />
                    <span>Selecionar faixas do álbum (vários áudios)</span>
                    <input
                        id="album-tracks"
                        type="file"
                        accept="audio/*"
                        multiple
                        onChange={handleTracksChange}
                        className="hidden"
                    />
                </label>

                {tracks.length > 0 && (
                    <div className="flex max-h-36 flex-col gap-2 overflow-y-auto pr-1">
                        {tracks.map((track, index) => (
                            <div
                                key={track.id}
                                className="flex items-center gap-2 rounded-lg border border-bg_03 bg-bg_01/70 px-3 py-1.5"
                            >
                                <span className="w-6 text-xs font-bold text-fg_03">{index + 1}.</span>
                                <input
                                    type="text"
                                    value={track.title}
                                    onChange={(e) => handleTrackTitleChange(track.id, e.target.value)}
                                    className="flex-1 bg-transparent text-sm text-abw_1 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveTrack(track.id)}
                                    className="cursor-pointer rounded p-1 text-fg_03 transition-colors hover:text-p_0"
                                    title="Remover faixa"
                                >
                                    <Trash2 className="size-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {error && (
                <p className="text-sm font-semibold text-p_0">{error}</p>
            )}

            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={submitting}
                    className="cursor-pointer rounded-full bg-p_0 px-8 py-2.5 font-bold text-abw_1 transition-colors hover:bg-p_01 disabled:opacity-60"
                >
                    {submitting ? 'Enviando álbum...' : 'Adicionar álbum'}
                </button>
            </div>
        </form>
    )
}

export default AddAlbumForm
