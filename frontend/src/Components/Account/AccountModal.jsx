import React from 'react'
import { UserRound, X } from 'lucide-react'
import { toast } from 'sonner'
import { useUIContext } from '../Contexts/UI/UIContext'
import { apiRequest } from '../../services/api'
import ELSD from '../../scripts/ELSD'

const regions = [
    'Brasil',
    'Portugal',
    'Estados Unidos',
    'Japão',
    'Outro',
]

function AccountModalForm({ onClose }) {
    const { userName, setUserName } = useUIContext()

    const [name, setName] = React.useState(userName || '')
    const [bio, setBio] = React.useState(() => ELSD.read('userBio', '') || '')
    const [region, setRegion] = React.useState(() => ELSD.read('userRegion', 'Brasil') || 'Brasil')
    const [error, setError] = React.useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')

        const trimmedName = name.trim()
        if (!trimmedName) {
            setError('Informe um nome de usuário.')
            return
        }

        try {
            await apiRequest('/auth/me', {
                method: 'PUT',
                body: {
                    name: trimmedName,
                    bio: bio.trim(),
                    region,
                },
            })

            ELSD.write('userName', trimmedName)
            ELSD.write('userBio', bio.trim())
            ELSD.write('userRegion', region)
            setUserName(trimmedName)
            toast.success('Perfil atualizado!')
            onClose()
        } catch (err) {
            setError(err.message || 'Erro ao atualizar perfil.')
            toast.error(err.message || 'Erro ao atualizar perfil.')
        }
    }

    return (
        <div
            onClick={onClose}
            className="fixed z-20 h-screen w-screen bg-abw_0/50 backdrop-blur-md"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="barlow fixed z-20 top-1/2 left-1/2 animate-fade-in
                        flex w-[92%] max-w-lg -translate-x-1/2 -translate-y-1/2
                        flex-col gap-5 rounded-xl border-2 border-p_0/50 p-6
                        bg-p_03/20 glass-black"
            >
                <div className="flex w-full flex-row items-center justify-between">
                    <span className="flex size-8 items-center justify-center rounded-full bg-p_0/20 text-p_0">
                        <UserRound className="size-4" />
                    </span>
                    <h1 className="text-xl font-bold text-white">Editar conta</h1>
                    <X
                        onClick={onClose}
                        className="size-8 text-white bg-p_03/75 rounded-full p-1 cursor-pointer hover:bg-p_0/50 transition-all duration-150"
                    />
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="account-name" className="text-sm font-bold text-abw_1">
                            Nome de usuário
                        </label>
                        <input
                            id="account-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Seu nome"
                            className="w-full rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="account-bio" className="text-sm font-bold text-abw_1">
                            Biografia
                        </label>
                        <textarea
                            id="account-bio"
                            rows={3}
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="Fale um pouco sobre seu gosto musical..."
                            className="w-full resize-none rounded-lg border border-bg_03 bg-bg_01/80 px-4 py-2.5 text-abw_1 placeholder:text-fg_02 focus:border-p_0 focus:outline-none transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="account-region" className="text-sm font-bold text-abw_1">
                            Região
                        </label>
                        <select
                            id="account-region"
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            className="w-full rounded-lg border border-bg_03 bg-bg_01 px-4 py-2.5 text-abw_1 focus:border-p_0 focus:outline-none transition-colors"
                        >
                            {regions.map((item) => (
                                <option key={item} value={item} className="bg-bg_02 text-abw_1">
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    {error && (
                        <p className="text-sm font-semibold text-p_0">{error}</p>
                    )}

                    <div className="mt-2 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer rounded-full border border-bg_03 px-6 py-2.5 font-bold text-fg_03 transition-colors hover:border-abw_1/40 hover:text-abw_1"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="cursor-pointer rounded-full bg-p_0 px-8 py-2.5 font-bold text-abw_1 transition-colors hover:bg-p_01"
                        >
                            Salvar alterações
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

function AccountModal() {
    const { showAccountModal, setShowAccountModal } = useUIContext()

    if (!showAccountModal) return null

    return <AccountModalForm onClose={() => setShowAccountModal(false)} />
}

export default AccountModal
