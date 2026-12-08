import { ChevronLeft } from 'lucide-react'

function CollapseSidebarButton({ collapsed, hovering, onClick }) {
    return (
        <button
            title="Recolher"
            className={`flex ${collapsed ? "absolute" : "absolute left-2"} w-6 h-6 opacity-0 rotate-0 ${hovering ? 'right-15 cursor-pointer opacity-100' : 'opacity-0 right-15'} ${collapsed ? 'rotate-180' : ''} transition-all duration-300`}
            onClick={onClick}
        >
            <ChevronLeft className="w-6 h-6 shrink-0 text-white" aria-label="Recolher biblioteca" />
        </button>
    )
}

export default CollapseSidebarButton
