import React from 'react'
import { MapPin, UserRound } from 'lucide-react'

function UserAttribution({ user, fallbackName = 'Usuário' }) {
    const [isOpen, setIsOpen] = React.useState(false)

    if (!user?.id) {
        return <span className="text-[11px] text-fg_02">Por {fallbackName}</span>
    }

    return (
        <span className="relative inline-flex" onClick={(event) => event.stopPropagation()}>
            <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                className="cursor-pointer text-[11px] text-fg_02 underline decoration-dotted underline-offset-2 hover:text-white"
            >
                Por {user.name || fallbackName}
            </button>
            {isOpen && (
                <span className="absolute bottom-full left-0 z-50 mb-2 block w-64 rounded-xl border border-p_0/40 bg-bg_01 p-4 text-left text-abw_1 shadow-2xl">
                    <span className="mb-2 flex items-center gap-2 font-bold text-white">
                        <UserRound className="size-4 text-p_0" />
                        {user.name || fallbackName}
                    </span>
                    <span className="block text-xs leading-relaxed text-fg_03">
                        {user.bio?.trim() || 'Este usuário ainda não adicionou uma biografia.'}
                    </span>
                    <span className="mt-3 flex items-center gap-1.5 text-xs text-fg_02">
                        <MapPin className="size-3.5 text-p_0" />
                        {user.region && user.region !== 'Unknown' ? user.region : 'Região não informada'}
                    </span>
                    <button type="button" onClick={() => setIsOpen(false)} className="mt-3 cursor-pointer text-xs font-semibold text-p_0 hover:text-white">
                        Fechar
                    </button>
                </span>
            )}
        </span>
    )
}

export default UserAttribution
