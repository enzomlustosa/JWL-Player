import React from 'react'
import { AudioLines, ImagePlus } from 'lucide-react'

function AddTrackForm({ onClose }) {
    const [title, setTitle] = React.useState('')
    const [artist, setArtist] = React.useState('')
    const [audioFile, setAudioFile] = React.useState(null)
    const [coverFile, setCoverFile] = React.useState(null)
    const [coverPreview, setCoverPreview] = React.useState('')
    const [error, setError] = React.useState('')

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

    function handleSubmit(e) {
        e.preventDefault()
        setError('')

        if (!audioFile) {
            setError('Selecione um arquivo de áudio (.mp3, .wav, etc.).')
            return
        }

        if (!title.trim() || !artist.trim()) {
            setError('Preencha o nome da faixa e o artista.')
            return
        }

        // Temporário até conectarmos com a API
        console.log('Nova faixa:', { title: title.trim(), artist: artist.trim(), audioFile, coverFile })

        setTitle('')
        setArtist('')
        setAudioFile(null)
        setCoverFile(null)
        setCoverPreview('')
        onClose()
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
                        <input
                            id="track-artist"
                            type="text"
                            value={artist}
                            onChange={(e) => setArtist(e.target.value)}
                            placeholder="Insira o nome do artista"
                            className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
                    </div>

                    {error && (
                        <p className="text-sm font-semibold text-p_0">{error}</p>
                    )}
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="cursor-pointer rounded-full bg-p_0 px-8 py-2.5 font-bold text-abw_1 transition-colors hover:bg-p_01"
                    >
                        Adicionar faixa
                    </button>
                </div>
            </div>
        </form>
    )
}

export default AddTrackForm
