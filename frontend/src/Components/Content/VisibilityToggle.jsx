import { Globe, Lock } from 'lucide-react'

function VisibilityToggle({ isPublic, onChange, disabled = false, masculine = false }) {
    const publicLabel = masculine ? 'Público (todos veem)' : 'Pública (todos veem)'
    const privateLabel = masculine ? 'Privado (só você)' : 'Privada (só você)'

    return (
        <div className="grid grid-cols-2 gap-2">
            <button
                type="button"
                disabled={disabled}
                onClick={() => onChange(true)}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition-colors disabled:opacity-60 ${
                    isPublic
                        ? 'border-p_0 bg-p_0/25 text-white'
                        : 'border-bg_03 bg-bg_01/60 text-fg_03 hover:border-p_0/40 hover:text-white'
                }`}
            >
                <Globe className="size-4 shrink-0 text-p_0" />
                <span className="truncate">{publicLabel}</span>
            </button>

            <button
                type="button"
                disabled={disabled}
                onClick={() => onChange(false)}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition-colors disabled:opacity-60 ${
                    !isPublic
                        ? 'border-p_0 bg-p_0/25 text-white'
                        : 'border-bg_03 bg-bg_01/60 text-fg_03 hover:border-p_0/40 hover:text-white'
                }`}
            >
                <Lock className="size-4 shrink-0 text-p_0" />
                <span className="truncate">{privateLabel}</span>
            </button>
        </div>
    )
}

export default VisibilityToggle
