import React from 'react'
import { ImagePlus } from 'lucide-react'
import { toast } from 'sonner'
import { apiRequest } from '../../services/api'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import VisibilityToggle from './VisibilityToggle'

function CreatePlaylistForm({ onClose }) {
    const { refreshLibrary } = usePlayerContext()
    const [name, setName] = React.useState('')
    const [description, setDescription] = React.useState('')
    const [isPublic, setIsPublic] = React.useState(true)
    const [coverFile, setCoverFile] = React.useState(null)
    const [coverPreview, setCoverPreview] = React.useState('')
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

    async function handleSubmit(e) {
        e.preventDefault()
        if (submitting) return
        setError('')

        if (!name.trim()) {
            setError('Dê um nome para a playlist.')
            return
        }

        setSubmitting(true)
        try {
            const formData = new FormData()
            formData.append('name', name.trim())
            formData.append('isPublic', String(isPublic))
            if (description.trim()) formData.append('description', description.trim())
            if (coverFile) formData.append('cover', coverFile)

            await apiRequest('/playlists', { method: 'POST', body: formData })
            await refreshLibrary?.()
            toast.success('Playlist criada!')

            setName('')
            setDescription('')
            setIsPublic(true)
            setCoverFile(null)
            setCoverPreview('')
            onClose()
        } catch (err) {
            setError(err.message || 'Erro ao criar playlist.')
            toast.error(err.message || 'Erro ao criar playlist.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6 p-4 md:flex-row md:p-6">
            <label
                htmlFor="playlist-cover"
                className="group relative flex aspect-square w-44 shrink-0 cursor-pointer flex-col items-center justify-center self-center overflow-hidden rounded-lg border border-p_0/30 glass-p_0 transition-all duration-300 hover:bg-p_0/20 md:w-52 md:self-start"
            >
                {coverPreview ? (
                    <img src={coverPreview} alt="Prévia da capa" className="h-full w-full object-cover" />
                ) : (
                    <>
                        <ImagePlus className="size-12 text-white opacity-50 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
                        <span className="mt-2 text-sm font-bold text-white opacity-50 transition-opacity duration-300 group-hover:opacity-100">
                            Escolher capa
                        </span>
                    </>
                )}
                <input
                    id="playlist-cover"
                    type="file"
                    accept="image/*"
                    onChange={handleCoverChange}
                    className="hidden"
                />
            </label>

            <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="playlist-name" className="text-sm font-bold text-abw_1">
                            Nome da playlist
                        </label>
                        <input
                            id="playlist-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ex: Minha playlist"
                            className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="playlist-description" className="text-sm font-bold text-abw_1">
                            Descrição (opcional)
                        </label>
                        <textarea
                            id="playlist-description"
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Sobre o que é essa playlist?"
                            className="w-full resize-none rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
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
                        {submitting ? 'Criando...' : 'Criar playlist'}
                    </button>
                </div>
            </div>
        </form>
    )
}

export default CreatePlaylistForm
