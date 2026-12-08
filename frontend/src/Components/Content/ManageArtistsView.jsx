import React from 'react'
import { ArrowLeft, ImagePlus, Palette, Pencil, Search, Trash2, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import { apiRequest } from '../../services/api'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import AddArtistForm from './AddArtistForm'

function EditArtistForm({ artist, onBack, onClose }) {
    const { refreshLibrary } = usePlayerContext()
    const [name, setName] = React.useState(artist.name || '')
    const [bio, setBio] = React.useState(artist.bio || '')
    const [accentColor, setAccentColor] = React.useState(artist.accentColor || '#5C0225')
    const [imageFile, setImageFile] = React.useState(null)
    const [imagePreview, setImagePreview] = React.useState(artist.imageUrl || '')
    const [error, setError] = React.useState('')
    const [submitting, setSubmitting] = React.useState(false)
    const [confirmDelete, setConfirmDelete] = React.useState(false)

    React.useEffect(() => {
        return () => {
            if (imagePreview && imagePreview.startsWith('blob:')) {
                URL.revokeObjectURL(imagePreview)
            }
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
            setError('Informe o nome do artista.')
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
            formData.append('bio', bio.trim())
            formData.append('accentColor', accentColor.toUpperCase())
            if (imageFile) formData.append('image', imageFile)

            await apiRequest(`/artists/${artist.id}`, {
                method: 'PUT',
                body: formData,
            })
            await refreshLibrary?.()
            toast.success('Artista atualizado!')
            onBack()
        } catch (err) {
            setError(err.message || 'Erro ao atualizar artista.')
            toast.error(err.message || 'Erro ao atualizar artista.')
        } finally {
            setSubmitting(false)
        }
    }

    async function handleDelete() {
        if (submitting) return
        setSubmitting(true)
        try {
            await apiRequest(`/artists/${artist.id}`, { method: 'DELETE' })
            await refreshLibrary?.()
            toast.success('Artista excluído.')
            onBack()
        } catch (err) {
            toast.error(err.message || 'Erro ao excluir artista.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="flex w-full flex-col gap-4">
            <div className="flex items-center justify-between px-4 md:px-6">
                <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-fg_03 transition-colors hover:text-white"
                >
                    <ArrowLeft className="size-4" />
                    Voltar para a lista
                </button>
                <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer text-xs font-semibold text-fg_03 transition-colors hover:text-white"
                >
                    Fechar modal
                </button>
            </div>

            <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6 px-4 pb-4 md:flex-row md:px-6 md:pb-6">
                <label
                    htmlFor="edit-artist-image"
                    className="group relative flex aspect-square w-40 shrink-0 cursor-pointer flex-col items-center justify-center self-center overflow-hidden rounded-lg border border-p_0/30 glass-p_0 transition-all duration-300 hover:bg-p_0/20 md:w-44 md:self-start"
                >
                    {imagePreview ? (
                        <img src={imagePreview} alt={artist.name} className="h-full w-full object-cover" />
                    ) : (
                        <>
                            <ImagePlus className="size-10 text-white opacity-50 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
                            <span className="mt-2 text-xs font-bold text-white opacity-50 group-hover:opacity-100">
                                Alterar imagem
                            </span>
                        </>
                    )}
                    <input
                        id="edit-artist-image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                    />
                </label>

                <div className="flex flex-1 flex-col justify-between gap-4">
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                            <label htmlFor="edit-artist-name" className="text-sm font-bold text-abw_1">
                                Nome do artista
                            </label>
                            <input
                                id="edit-artist-name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2 text-abw_1 focus:border-p_0 focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label htmlFor="edit-artist-bio" className="text-sm font-bold text-abw_1">
                                Biografia
                            </label>
                            <textarea
                                id="edit-artist-bio"
                                rows={3}
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                className="w-full resize-none rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2 text-abw_1 focus:border-p_0 focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label htmlFor="edit-artist-accent" className="text-sm font-bold text-abw_1">
                                Cor de destaque
                            </label>
                            <div className="flex items-center gap-2">
                                <label
                                    htmlFor="edit-artist-picker"
                                    className="relative size-10 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-bg_03"
                                    style={{ backgroundColor: /^#[0-9a-fA-F]{6}$/.test(accentColor) ? accentColor : '#5C0225' }}
                                >
                                    <Palette className="absolute inset-0 m-auto size-4 text-white/70 opacity-0 transition-opacity hover:opacity-100" />
                                    <input
                                        id="edit-artist-picker"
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
                                    id="edit-artist-accent"
                                    type="text"
                                    value={accentColor}
                                    onChange={(e) => handleAccentTextChange(e.target.value)}
                                    maxLength={7}
                                    spellCheck="false"
                                    className="min-w-0 flex-1 rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2 font-mono text-abw_1 uppercase focus:border-p_0 focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        {error && (
                            <p className="text-sm font-semibold text-p_0">{error}</p>
                        )}
                    </div>

                    {confirmDelete ? (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-p_0/50 bg-p_03/30 px-3 py-2">
                            <span className="text-xs font-bold text-white">Tem certeza que deseja excluir este artista?</span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={submitting}
                                    onClick={() => setConfirmDelete(false)}
                                    className="cursor-pointer rounded-full border border-bg_03 px-3 py-1 text-xs font-bold text-fg_03 hover:text-white"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="button"
                                    disabled={submitting}
                                    onClick={handleDelete}
                                    className="cursor-pointer rounded-full bg-p_0 px-3 py-1 text-xs font-bold text-white hover:bg-p_01 disabled:opacity-60"
                                >
                                    Sim, excluir
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-wrap items-center justify-end gap-3">
                            <button
                                type="button"
                                disabled={submitting}
                                onClick={() => setConfirmDelete(true)}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-p_0/50 px-4 py-2 text-sm font-bold text-p_0 transition-colors hover:bg-p_0/15"
                            >
                                <Trash2 className="size-4" />
                                Excluir
                            </button>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="cursor-pointer rounded-full bg-p_0 px-6 py-2 text-sm font-bold text-abw_1 transition-colors hover:bg-p_01 disabled:opacity-60"
                            >
                                {submitting ? 'Salvando...' : 'Salvar alterações'}
                            </button>
                        </div>
                    )}
                </div>
            </form>
        </div>
    )
}

function ManageArtistsView({ onClose }) {
    const { artists = [] } = usePlayerContext()
    const [tab, setTab] = React.useState('create')
    const [search, setSearch] = React.useState('')
    const [selectedArtistId, setSelectedArtistId] = React.useState(null)

    const selectedArtist = artists.find((a) => a.id === selectedArtistId)

    const filteredArtists = artists.filter((artist) =>
        artist.name?.toLowerCase().includes(search.trim().toLowerCase())
    )

    return (
        <div className="flex w-full flex-col gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2 px-4 pt-2">
                <button
                    type="button"
                    onClick={() => {
                        setTab('create')
                        setSelectedArtistId(null)
                    }}
                    className={`cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                        tab === 'create'
                            ? 'bg-p_0 text-white'
                            : 'border border-bg_03 bg-bg_01/60 text-fg_03 hover:text-white'
                    }`}
                >
                    Novo artista
                </button>
                <button
                    type="button"
                    onClick={() => setTab('edit')}
                    className={`cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                        tab === 'edit'
                            ? 'bg-p_0 text-white'
                            : 'border border-bg_03 bg-bg_01/60 text-fg_03 hover:text-white'
                    }`}
                >
                    Editar artistas existentes ({artists.length})
                </button>
            </div>

            {tab === 'create' ? (
                <AddArtistForm onClose={onClose} />
            ) : selectedArtist ? (
                <EditArtistForm
                    key={selectedArtist.id}
                    artist={selectedArtist}
                    onBack={() => setSelectedArtistId(null)}
                    onClose={onClose}
                />
            ) : (
                <div className="flex w-full flex-col gap-3 px-4 pb-4 md:px-6 md:pb-6">
                    <div className="flex items-center gap-2 rounded-lg border border-bg_03 bg-bg_01/80 px-3 py-2">
                        <Search className="size-4 shrink-0 text-fg_03" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Filtrar artistas existentes..."
                            className="w-full bg-transparent text-sm text-abw_1 placeholder:text-fg_02 focus:outline-none"
                        />
                    </div>

                    <div className="flex max-h-72 flex-col gap-2 overflow-y-auto pr-1">
                        {filteredArtists.length === 0 ? (
                            <p className="rounded-lg bg-bg_01/50 p-6 text-center text-sm text-fg_03">
                                Nenhum artista encontrado.
                            </p>
                        ) : (
                            filteredArtists.map((artist) => (
                                <div
                                    key={artist.id}
                                    onClick={() => setSelectedArtistId(artist.id)}
                                    className="flex cursor-pointer items-center gap-3 rounded-lg border border-bg_03/60 bg-bg_01/70 p-2.5 transition-colors hover:border-p_0/50 hover:bg-p_0/15"
                                >
                                    {artist.imageUrl ? (
                                        <img
                                            src={artist.imageUrl}
                                            alt={artist.name}
                                            className="h-11 w-11 shrink-0 rounded-full object-cover"
                                        />
                                    ) : (
                                        <span
                                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"
                                            style={{ backgroundColor: artist.accentColor || '#5C0225' }}
                                        >
                                            <UserRound className="size-5" />
                                        </span>
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-bold text-white">{artist.name}</p>
                                        <p className="truncate text-xs text-fg_03">
                                            {artist.bio || 'Sem biografia'}
                                        </p>
                                    </div>

                                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-p_0/20 px-3 py-1 text-xs font-bold text-p_0">
                                        <Pencil className="size-3.5" />
                                        Editar
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default ManageArtistsView
