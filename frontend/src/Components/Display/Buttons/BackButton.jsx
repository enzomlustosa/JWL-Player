import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

function BackButton() {
    const navigate = useNavigate()

    return (
        <button
            type="button"
            aria-label="Voltar"
            onClick={() => navigate(-1)}
            className="bg-black/50 glass-p_0  cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-all duration-100"
        >
            <ChevronLeft size={25} className="flex flex-row relative right-0.5" aria-hidden="true" />
        </button>
    )
}

export default BackButton
