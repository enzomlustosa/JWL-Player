import React from 'react'
import { Check, ChevronDown, Search, UserRound } from 'lucide-react'

function ArtistSelectDropdown({
    id,
    value,
    onChange,
    artists = [],
    placeholder = 'Selecione um artista',
}) {
    const [isOpen, setIsOpen] = React.useState(false)
    const [search, setSearch] = React.useState('')
    const containerRef = React.useRef(null)
    const searchInputRef = React.useRef(null)

    React.useEffect(() => {
        function handleClickOutside(e) {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    React.useEffect(() => {
        if (isOpen && searchInputRef.current) {
            searchInputRef.current.focus()
        }
    }, [isOpen])

    const filteredArtists = artists.filter((artist) =>
        artist.name.toLowerCase().includes(search.trim().toLowerCase())
    )

    function handleSelect(artistName) {
        onChange(artistName)
        setSearch('')
        setIsOpen(false)
    }

    return (
        <div ref={containerRef} className="relative w-full">
            <button
                id={id}
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-4 py-2.5 text-left transition-colors ${
                    isOpen ? 'border-p_0 bg-bg_01' : 'border-bg_03 bg-bg_01/80 hover:border-p_0/50'
                }`}
            >
                <span className={`truncate ${value ? 'text-abw_1' : 'text-fg_02'}`}>
                    {value || placeholder}
                </span>
                <ChevronDown
                    className={`size-4 shrink-0 text-fg_03 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-p_0' : ''
                    }`}
                />
            </button>

            {isOpen && (
                <div className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-lg border border-p_0/40 bg-bg_02 shadow-2xl">
                    <div className="flex items-center gap-2 border-b border-bg_03 px-3 py-2">
                        <Search className="size-4 shrink-0 text-fg_03" />
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Filtrar artista pelo nome..."
                            className="w-full bg-transparent text-sm text-abw_1 placeholder:text-fg_02 focus:outline-none"
                        />
                    </div>

                    <div className="max-h-44 overflow-y-auto p-1">
                        {filteredArtists.length > 0 ? (
                            filteredArtists.map((artist) => {
                                const isSelected = value === artist.name
                                return (
                                    <button
                                        key={artist.id ?? artist.name}
                                        type="button"
                                        onClick={() => handleSelect(artist.name)}
                                        className={`flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors ${
                                            isSelected
                                                ? 'bg-p_0/20 font-semibold text-abw_1'
                                                : 'text-abw_1/85 hover:bg-bg_03'
                                        }`}
                                    >
                                        <span className="flex items-center gap-2 truncate">
                                            <UserRound className="size-4 shrink-0 text-fg_03" />
                                            <span className="truncate">{artist.name}</span>
                                        </span>
                                        {isSelected && <Check className="size-4 shrink-0 text-p_0" />}
                                    </button>
                                )
                            })
                        ) : (
                            <div className="px-3 py-3 text-center text-xs text-fg_03">
                                {artists.length === 0
                                    ? 'Nenhum artista cadastrado ainda.'
                                    : 'Nenhum artista encontrado com esse nome.'}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export default ArtistSelectDropdown
