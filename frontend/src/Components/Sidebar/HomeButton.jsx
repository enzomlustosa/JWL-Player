import { Home } from 'lucide-react'

function HomeButton({ collapsed }) {
    return (
        <div className="mb-2 glass-p_03 hover:glass-p_0 text-nowrap rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-around">
            <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : "justify-baseline"} p-5 pl75`}>
                <Home className="w-6 h-6 shrink-0 text-white" aria-label="Início" />
                <p className={`font-bold ${collapsed ? 'hidden' : 'block'}`}>Início</p>
            </div>
        </div>
    )
}

export default HomeButton
