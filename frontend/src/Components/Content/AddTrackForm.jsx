import React from 'react'
import { AudioLines, ImagePlus, Palette } from 'lucide-react'
import { toast } from 'sonner'
import { apiRequest, getAudioDuration } from '../../services/api'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import ArtistSelectDropdown from './ArtistSelectDropdown'
import VisibilityToggle from './VisibilityToggle'

function AddTrackForm({ onClose }) {
    const { artists = [], refreshLibrary, addTrackToLibrary } = usePlayerContext()
    const [title, setTitle] = React.useState('')
    const [artist, setArtist] = React.useState('')
    const [accentColor, setAccentColor] = React.useState('#FF0666')
    const [isPublic, setIsPublic] = React.useState(true)
    const [audioFile, setAudioFile] = React.useState(null)
    const [coverFile, setCoverFile] = React.useState(null)
    const [coverPreview, setCoverPreview] = React.useState('')
    const [error, setError] = React.useState('')
    const [submitting, setSubmitting] = React.useState(false)

    React.useEffect(() => {
        return () => {
            if (coverPreview) URL.revokeObjectURL(coverPreview)
        }
    }, [coverPreview])

    function handleAudioChange(e) {
        const file = e.target.files?.[0]
        if (!file) return

        setAudioFile(file)
        if (!title.trim()) {
            setTitle(file.name.replace(/\.[^/.]+$/, ''))
        }
    }

    function handleCoverChange(e) {
        const file = e.target.files?.[0]
        if (!file) return

        setCoverFile(file)
        setCoverPreview(URL.createObjectURL(file))
    }

    function handleAccentTextChange(value) {
        setAccentColor(value)
        if (/^#[0-9a-fA-F]{6}$/.test(value)) {
            setError('')
        }
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (submitting) return
        setError('')

        if (!audioFile) {
            setError('Selecione um arquivo de áudio (.mp3, .wav, etc.).')
            return
        }

        if (!title.trim()) {
            setError('Preencha o nome da faixa.')
            return
        }

        if (!/^#[0-9a-fA-F]{6}$/.test(accentColor)) {
            setError('Insira uma cor hexadecimal válida, como #FF0666.')
            return
        }

        setSubmitting(true)
        try {
            const selectedArtist = artists.find((a) => a.name === artist)
            const duration = await getAudioDuration(audioFile)
            const formData = new FormData()
            formData.append('name', title.trim())
            formData.append('audio', audioFile)
            formData.append('accentColor', accentColor.toUpperCase())
            formData.append('isPublic', String(isPublic))
            if (duration > 0) formData.append('duration', String(duration))
            if (coverFile) formData.append('cover', coverFile)
            if (selectedArtist?.id) formData.append('artistIds', JSON.stringify([selectedArtist.id]))

            const data = await apiRequest('/tracks', { method: 'POST', body: formData })
            if (data?.track?.id) {
                addTrackToLibrary?.(data.track.id)
            }
            await refreshLibrary?.()
            toast.success('Faixa adicionada à biblioteca!')

            setTitle('')
            setArtist('')
            setAccentColor('#FF0666')
            setIsPublic(true)
            setAudioFile(null)
            setCoverFile(null)
            setCoverPreview('')
            onClose()
        } catch (err) {
            setError(err.message || 'Erro ao adicionar faixa.')
            toast.error(err.message || 'Erro ao adicionar faixa.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6 p-4 md:flex-row md:p-6">
            <label
                htmlFor="track-cover"
                className="group relative flex aspect-square w-44 shrink-0 cursor-pointer flex-col items-center justify-center self-center overflow-hidden rounded-lg border border-p_0/30 glass-p_0 transition-all duration-300 hover:bg-p_0/20 md:w-52 md:self-start"
            >
                {coverPreview ? (
                    <img src={coverPreview} alt="Prévia da capa" className="h-full w-full object-cover" />
                ) : (
                    <>
                        <ImagePlus className="size-12 text-white opacity-50 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
                        <span className="mt-2 text-sm font-bold text-white opacity-50 transition-opacity duration-300 group-hover:opacity-100">
                            Capa da faixa
                        </span>
                    </>
                )}
                <input
                    id="track-cover"
                    type="file"
                    accept="image/*"
                    onChange={handleCoverChange}
                    className="hidden"
                />
            </label>

            <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                    <label
                        htmlFor="track-audio"
                        className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-p_0/50 bg-bg_01/80 px-4 py-3 text-abw_1 transition-colors hover:border-p_0 hover:bg-p_0/10"
                    >
                        <AudioLines className="size-6 shrink-0 text-p_0" />
                        <span className="truncate text-sm font-medium text-abw_1">
                            {audioFile ? audioFile.name : 'Escolher arquivo de áudio (MP3, WAV...)'}
                        </span>
                        <input
                            id="track-audio"
                            type="file"
                            accept="audio/*"
                            onChange={handleAudioChange}
                            className="hidden"
                        />
                    </label>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="track-title" className="text-sm font-bold text-abw_1">
                            Nome da faixa
                        </label>
                        <input
                            id="track-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Insira o nome da faixa"
                            className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="track-artist" className="text-sm font-bold text-abw_1">
                            Artista
                        </label>
                        <ArtistSelectDropdown
                            id="track-artist"
                            value={artist}
                            onChange={setArtist}
                            artists={artists}
                            placeholder="Selecione um artista"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="track-accent-text" className="text-sm font-bold text-abw_1">
                            Cor de destaque
                        </label>
                        <div className="flex items-center gap-2">
                            <label
                                htmlFor="track-accent-picker"
                                className="relative size-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-bg_03"
                                style={{ backgroundColor: /^#[0-9a-fA-F]{6}$/.test(accentColor) ? accentColor : '#FF0666' }}
                                title="Abrir seletor de cores"
                            >
                                <Palette className="absolute inset-0 m-auto size-5 text-white/70 opacity-0 transition-opacity hover:opacity-100" />
                                <input
                                    id="track-accent-picker"
                                    type="color"
                                    value={/^#[0-9a-fA-F]{6}$/.test(accentColor) ? accentColor : '#FF0666'}
                                    onChange={(e) => {
                                        setAccentColor(e.target.value.toUpperCase())
                                        setError('')
                                    }}
                                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                                />
                            </label>
                            <input
                                id="track-accent-text"
                                type="text"
                                value={accentColor}
                                onChange={(e) => handleAccentTextChange(e.target.value)}
                                placeholder="#FF0666"
                                maxLength={7}
                                spellCheck="false"
                                className="min-w-0 flex-1 rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 font-mono text-abw_1 uppercase placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <span className="text-sm font-bold text-abw_1">Visibilidade</span>
                        <VisibilityToggle
                            isPublic={isPublic}
                            onChange={setIsPublic}
                            disabled={submitting}
                        />
                    </div>

                    {error && (
                        <p className="text-sm font-semibold text-p_0">{error}</p>
                    )}
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="cursor-pointer rounded-full bg-p_0 px-8 py-2.5 font-bold text-abw_1 transition-colors hover:bg-p_01 disabled:opacity-60"
                    >
                        {submitting ? 'Enviando...' : 'Adicionar faixa'}
                    </button>
                </div>
            </div>
        </form>
    )
}

export default AddTrackForm
