import { ArrowLeft, Compass, Disc3, Headphones, Home, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import NavBar from './NavBar'

function NotFoundContent({ compact, backTo }) {
    return (
        <div className="relative flex w-full max-w-3xl flex-col items-center overflow-hidden rounded-3xl border border-p_0/25 bg-[#10050b]/90 px-6 py-10 text-center shadow-[0_24px_100px_rgba(255,0,102,0.12)] sm:px-10 sm:py-14">
            <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-p_0/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 size-64 rounded-full bg-p_0/10 blur-3xl" />

            <div className="relative mb-5 flex size-16 items-center justify-center rounded-2xl border border-p_0/30 bg-p_0/10 text-p_0">
                <Disc3 className="size-8" />
                <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full border border-p_0/30 bg-[#10050b]">
                    <Search className="size-3.5" />
                </span>
            </div>

            <p className="relative mb-2 font-mono text-sm font-bold tracking-[0.35em] text-p_0">ERRO 404</p>
            <h1 className="relative text-3xl font-black tracking-tight text-white sm:text-5xl">
                Essa faixa saiu do roteiro.
            </h1>
            <p className="relative mt-4 max-w-xl text-sm leading-6 text-fg_03 sm:text-base">
                Não encontramos esta página. O endereço pode estar incorreto, ter mudado ou apontar para um conteúdo que não está mais disponível.
            </p>

            <div className="relative mt-7 grid w-full max-w-xl gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-left sm:grid-cols-2 sm:p-5">
                <div className="flex items-start gap-3">
                    <Compass className="mt-0.5 size-4 shrink-0 text-p_0" />
                    <p className="text-sm leading-5 text-fg_03">Confira se o endereço foi digitado corretamente.</p>
                </div>
                <div className="flex items-start gap-3">
                    <Headphones className="mt-0.5 size-4 shrink-0 text-p_0" />
                    <p className="text-sm leading-5 text-fg_03">Volte à sua biblioteca e continue ouvindo.</p>
                </div>
            </div>

            <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                    to={backTo}
                    className="inline-flex items-center gap-2 rounded-full bg-p_0 px-5 py-3 text-sm font-bold text-white transition hover:bg-p_01 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-p_0"
                >
                    <ArrowLeft className="size-4" />
                    Voltar para o JWL
                </Link>
                {!compact && (
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white transition hover:border-p_0/60 hover:bg-white/5"
                    >
                        <Home className="size-4" />
                        Ir para o início
                    </Link>
                )}
            </div>
        </div>
    )
}

function NotFoundPage({ compact = false, backTo = '/' }) {
    if (compact) {
        return (
            <div className="m-2 ml-0 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded bg-linear-to-b from-p_03/25 to-50% to-p_03/10 text-white">
                <NavBar />
                <main className="square-scroll flex min-h-0 flex-1 items-center justify-center overflow-y-auto p-4 sm:p-6">
                    <NotFoundContent compact backTo={backTo} />
                </main>
            </div>
        )
    }

    return (
        <main className="barlow relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070307] px-4 py-12 text-white sm:px-8">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,0,102,0.14),transparent_55%)]" />
            <NotFoundContent compact={false} backTo={backTo} />
        </main>
    )
}

export default NotFoundPage
