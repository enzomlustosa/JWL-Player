import React from 'react'
import { ImagePlus, Palette } from 'lucide-react'
import { toast } from 'sonner'
import { apiRequest } from '../../services/api'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'

function AddArtistForm({ onClose }) {
    const { refreshLibrary } = usePlayerContext()
    const [name, setName] = React.useState('')
    const [bio, setBio] = React.useState('')
    const [accentColor, setAccentColor] = React.useState('#5C0225')
    const [imageFile, setImageFile] = React.useState(null)
    const [imagePreview, setImagePreview] = React.useState('')
    const [error, setError] = React.useState('')
    const [submitting, setSubmitting] = React.useState(false)

    React.useEffect(() => {
        return () => {
            if (imagePreview) URL.revokeObjectURL(imagePreview)
        }
    }, [imagePreview])

    function handleImageChange(e) {
        const file = e.target.files?.[0]
        if (!file) return

        setImageFile(file)
        setImagePreview(URL.createObjectURL(file))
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

        if (!name.trim()) {
            setError('Dê um nome para o artista.')
            return
        }

        if (!/^#[0-9a-fA-F]{6}$/.test(accentColor)) {
            setError('Insira uma cor hexadecimal válida, como #5C0225.')
            return
        }

        setSubmitting(true)
        try {
            const formData = new FormData()
            formData.append('name', name.trim())
            if (bio.trim()) formData.append('bio', bio.trim())
            formData.append('accentColor', accentColor.toUpperCase())
            if (imageFile) formData.append('image', imageFile)

            await apiRequest('/artists', { method: 'POST', body: formData })
            await refreshLibrary?.()
            toast.success('Artista cadastrado!')

            setName('')
            setBio('')
            setAccentColor('#5C0225')
            setImageFile(null)
            setImagePreview('')
            onClose()
        } catch (err) {
            setError(err.message || 'Erro ao cadastrar artista.')
            toast.error(err.message || 'Erro ao cadastrar artista.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6 p-4 md:flex-row md:p-6">
            <label
                htmlFor="artist-image"
                className="group relative flex aspect-square w-44 shrink-0 cursor-pointer flex-col items-center justify-center self-center overflow-hidden rounded-lg border border-p_0/30 glass-p_0 transition-all duration-300 hover:bg-p_0/20 md:w-52 md:self-start"
            >
                {imagePreview ? (
                    <img src={imagePreview} alt="Prévia da imagem do artista" className="h-full w-full object-cover" />
                ) : (
                    <>
                        <ImagePlus className="size-12 text-white opacity-50 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
                        <span className="mt-2 text-sm font-bold text-white opacity-50 transition-opacity duration-300 group-hover:opacity-100">
                            Imagem do artista
                        </span>
                    </>
                )}
                <input
                    id="artist-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                />
            </label>

            <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="artist-name" className="text-sm font-bold text-abw_1">
                            Nome do artista
                        </label>
                        <input
                            id="artist-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Insira o nome do artista"
                            className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="artist-bio" className="text-sm font-bold text-abw_1">
                            Biografia (opcional)
                        </label>
                        <textarea
                            id="artist-bio"
                            rows={4}
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="Conte um pouco sobre o artista"
                            className="w-full resize-none rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="artist-accent-text" className="text-sm font-bold text-abw_1">
                            Cor de destaque
                        </label>
                        <div className="flex items-center gap-2">
                            <label
                                htmlFor="artist-accent-picker"
                                className="relative size-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-bg_03"
                                style={{ backgroundColor: /^#[0-9a-fA-F]{6}$/.test(accentColor) ? accentColor : '#5C0225' }}
                                title="Abrir seletor de cores"
                            >
                                <Palette className="absolute inset-0 m-auto size-5 text-white/70 opacity-0 transition-opacity hover:opacity-100" />
                                <input
                                    id="artist-accent-picker"
                                    type="color"
                                    value={/^#[0-9a-fA-F]{6}$/.test(accentColor) ? accentColor : '#5C0225'}
                                    onChange={(e) => {
                                        setAccentColor(e.target.value.toUpperCase())
                                        setError('')
                                    }}
                                    className="absolute inset-0 size-full cursor-pointer opacity-0"
                                />
                            </label>
                            <input
                                id="artist-accent-text"
                                type="text"
                                value={accentColor}
                                onChange={(e) => handleAccentTextChange(e.target.value)}
                                placeholder="#5C0225"
                                maxLength={7}
                                spellCheck="false"
                                className="min-w-0 flex-1 rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 font-mono text-abw_1 uppercase placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                            />
                        </div>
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
                        {submitting ? 'Salvando...' : 'Adicionar artista'}
                    </button>
                </div>
            </div>
        </form>
    )
}

export default AddArtistForm
