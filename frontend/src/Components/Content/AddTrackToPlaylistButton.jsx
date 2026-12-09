import React from 'react'
import { CirclePlus } from 'lucide-react'
import { toast } from 'sonner'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'
import { apiRequest } from '../../services/api'

function AddTrackToPlaylistButton({ trackId, className = '' }) {
    const { currentUser, playlists = [], refreshLibrary } = usePlayerContext()
    const [open, setOpen] = React.useState(false)
    const [addingTo, setAddingTo] = React.useState(null)
    const ownPlaylists = playlists.filter((playlist) =>
        playlist.userId === currentUser?.id && !playlist.isFavorites
    )

    async function addToPlaylist(playlist) {
        setAddingTo(playlist.id)
        try {
            await apiRequest(`/playlists/${playlist.id}/tracks`, {
                method: 'POST',
                body: { trackId },
            })
            await refreshLibrary?.()
            toast.success(`Faixa adicionada à playlist ${playlist.name}!`)
            setOpen(false)
        } catch (error) {
            toast.error(error.message || 'Erro ao adicionar faixa à playlist.')
        } finally {
            setAddingTo(null)
        }
    }

    if (!trackId || !currentUser) return null

    return (
        <div className="relative" onClick={(event) => event.stopPropagation()}>
            <button
                type="button"
                title="Adicionar a uma playlist"
                aria-label="Adicionar a uma playlist"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-fg_03 transition-colors hover:bg-white/10 hover:text-p_0 ${className}`}
            >
                <CirclePlus className="size-5" />
            </button>
            {open && (
                <div className="absolute bottom-full right-0 z-50 mb-2 max-h-56 min-w-52 overflow-y-auto rounded-lg border border-p_0/40 bg-[#16050d] p-1 shadow-xl">
                    {ownPlaylists.length === 0 ? (
                        <p className="px-3 py-2 text-xs text-fg_03">Você ainda não tem playlists.</p>
                    ) : ownPlaylists.map((playlist) => (
                        <button
                            key={playlist.id}
                            type="button"
                            disabled={addingTo !== null}
                            onClick={() => addToPlaylist(playlist)}
                            className="block w-full cursor-pointer truncate rounded px-3 py-2 text-left text-sm text-white hover:bg-p_0/20 disabled:opacity-60"
                        >
                            {addingTo === playlist.id ? 'Adicionando...' : playlist.name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default AddTrackToPlaylistButton
