import { useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

function ForwardButton() {
    const navigate = useNavigate()

    return (
        <button
            type="button"
            aria-label="Avançar"
            onClick={() => navigate(1)}
            className="bg-black/50 glass-p_0 cursor-pointer inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-all duration-100"
        >
            <ChevronRight size={25} className="flex flex-row relative" aria-hidden="true" />
        </button>
    )
}

export default ForwardButton
