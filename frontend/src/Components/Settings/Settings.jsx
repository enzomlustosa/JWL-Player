import { Link } from 'react-router-dom'
import { ArrowLeft, Palette, Shield, Volume2 } from 'lucide-react'

const provisionalSections = [
    {
        id: 'appearance',
        title: 'Aparência',
        description: 'Tema, efeitos visuais e preferências da interface. (Em breve)',
        Icon: Palette,
    },
    {
        id: 'audio',
        title: 'Áudio e Reprodução',
        description: 'Qualidade do áudio, normalização de volume e reprodução contínua. (Em breve)',
        Icon: Volume2,
    },
    {
        id: 'privacy',
        title: 'Privacidade e Conta',
        description: 'Segurança da conta, senha e gerenciamento da sua biblioteca. (Em breve)',
        Icon: Shield,
    },
]

function Settings() {
    return (
        <main className="barlow min-h-screen bg-bg_0 text-abw_1 p-6 md:p-10">
            <div className="mx-auto flex max-w-3xl flex-col gap-8">
                <header className="flex items-center gap-4">
                    <Link
                        to="/app"
                        aria-label="Voltar para o player"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-bg_02 border border-bg_03 text-abw_1 transition-colors hover:border-p_0 hover:bg-p_0/20"
                    >
                        <ArrowLeft className="size-5" />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">Configurações</h1>
                        <p className="text-sm text-fg_03">Tela provisória — vamos expandir as opções em breve.</p>
                    </div>
                </header>

                <section className="flex flex-col gap-4">
                    {provisionalSections.map((section) => {
                        const SectionIcon = section.Icon
                        return (
                            <div
                                key={section.id}
                                className="flex items-start gap-4 rounded-2xl border border-bg_03 bg-bg_02 p-6 transition-colors hover:border-p_0/40"
                            >
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-p_03/40 text-p_0">
                                    <SectionIcon className="size-5" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h2 className="text-lg font-bold text-abw_1">{section.title}</h2>
                                    <p className="text-sm text-fg_03">{section.description}</p>
                                </div>
                            </div>
                        )
                    })}
                </section>
            </div>
        </main>
    )
}

export default Settings
