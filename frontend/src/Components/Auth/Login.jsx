import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { images } from '../../assets/js/assets'

function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [error, setError] = React.useState('')

    function handleSubmit(e) {
        e.preventDefault()
        setError('')

        if (!email.trim() || !password.trim()) {
            setError('Preencha e-mail e senha.')
            return
        }

        // Temporário até conectarmos com o back-end
        localStorage.setItem('token', 'dev-token')
        navigate('/app')
    }

    return (
        <main className="min-h-screen bg-bg_0 text-abw_1 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-bg_02 border border-bg_03 rounded-2xl p-8 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <Link to="/" className="mb-3 hover:scale-105 transition-transform">
                        <img src={images.J_Icon} alt="Logo" className="h-12 w-12 object-contain" />
                    </Link>
                    <h1 className="text-2xl font-bold">Entrar na sua conta</h1>
                    <p className="text-sm text-fg_03 mt-1">Acesse sua biblioteca de músicas</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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

                    {error && (
                        <p className="text-sm text-p_0 font-medium">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="mt-2 w-full py-3 rounded-full bg-p_0 hover:bg-p_01 text-abw_1 font-bold cursor-pointer transition-colors"
                    >
                        Entrar
                    </button>
                </form>

                <p className="text-center text-sm text-fg_03 mt-6">
                    Não tem uma conta?{' '}
                    <Link to="/register" className="text-p_0 hover:underline font-semibold">
                        Criar conta
                    </Link>
                </p>
            </div>
        </main>
    )
}

export default Login
