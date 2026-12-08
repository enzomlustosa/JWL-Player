import { Plus } from 'lucide-react'
import { useUIContext } from '../Contexts/UI/UIContext'

function CreatePlaylistButton({ collapsed, hovering }) {
    const { showAddContent, setShowAddContent } = useUIContext()

    return (
        <>
            <button
                title="Criar playlist"
                className={`cursor-pointer glass hover:glass-p_0 ${collapsed ? 'hidden' : 'block'} ${hovering ? "opacity-100" : "opacity-0"} transition-all duration-300 rounded-full p-2`}
                onClick={() => setShowAddContent(!showAddContent)}
            >
                <Plus className="w-6 h-6 shrink-0 text-white" aria-label="Criar playlist" />
            </button>
        </>
    )
}

export default CreatePlaylistButton
