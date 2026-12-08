import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { images } from '../../assets/js/assets'
import { apiRequest } from '../../services/api'
import ELSD from '../../scripts/ELSD'
import { useUIContext } from '../Contexts/UI/UIContext'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'

function Register() {
    const navigate = useNavigate()
    const { setUserName } = useUIContext()
    const { refreshLibrary } = usePlayerContext()
    const [name, setName] = React.useState('')
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [confirmPassword, setConfirmPassword] = React.useState('')
    const [error, setError] = React.useState('')
    const [loading, setLoading] = React.useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')

        if (!name.trim() || !email.trim() || !password.trim()) {
            setError('Preencha todos os campos.')
            return
        }

        if (password !== confirmPassword) {
            setError('As senhas não coincidem.')
            return
        }

        setLoading(true)
        try {
            const data = await apiRequest('/auth/register', {
                method: 'POST',
                body: {
                    name: name.trim(),
                    email: email.trim(),
                    password,
                },
            })

            localStorage.setItem('token', data.token)
            if (data.user?.name) {
                ELSD.write('userName', data.user.name)
                setUserName(data.user.name)
            }
            refreshLibrary()
            toast.success('Conta criada com sucesso!')
            navigate('/app')
        } catch (err) {
            setError(err.message || 'Erro ao criar conta.')
            toast.error(err.message || 'Não foi possível criar a conta.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen bg-bg_0 text-abw_1 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-bg_02 border border-bg_03 rounded-2xl p-8 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <Link to="/" className="mb-3 hover:scale-105 transition-transform">
                        <img src={images.J_Icon} alt="Logo" className="h-12 w-12 object-contain" />
                    </Link>
                    <h1 className="text-2xl font-bold">Criar conta</h1>
                    <p className="text-sm text-fg_03 mt-1">Comece a montar sua biblioteca</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-sm font-medium text-abw_1">
                            Nome
                        </label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Seu nome"
                            className="w-full px-4 py-3 rounded-lg bg-bg_01 border border-bg_03 text-abw_1 placeholder:text-fg_02 focus:outline-none focus:border-p_0 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm font-medium text-abw_1">
                            E-mail
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="seu@email.com"
                            className="w-full px-4 py-3 rounded-lg bg-bg_01 border border-bg_03 text-abw_1 placeholder:text-fg_02 focus:outline-none focus:border-p_0 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="password" className="text-sm font-medium text-abw_1">
                            Senha
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-lg bg-bg_01 border border-bg_03 text-abw_1 placeholder:text-fg_02 focus:outline-none focus:border-p_0 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="confirmPassword" className="text-sm font-medium text-abw_1">
                            Confirmar senha
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-3 rounded-lg bg-bg_01 border border-bg_03 text-abw_1 placeholder:text-fg_02 focus:outline-none focus:border-p_0 transition-colors"
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-p_0 font-medium">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-2 w-full py-3 rounded-full bg-p_0 hover:bg-p_01 disabled:opacity-60 text-abw_1 font-bold cursor-pointer transition-colors"
                    >
                        {loading ? 'Cadastrando...' : 'Cadastrar'}
                    </button>
                </form>

                <p className="text-center text-sm text-fg_03 mt-6">
                    Já tem uma conta?{' '}
                    <Link to="/login" className="text-p_0 hover:underline font-semibold">
                        Entrar
                    </Link>
                </p>
            </div>
        </main>
    )
}

export default Register
