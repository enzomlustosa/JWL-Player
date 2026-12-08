import { Library } from 'lucide-react'
import CollapseSidebarButton from './CollapseSidebarButton'
import CreatePlaylistButton from './CreatePlaylistButton'

function YourLibraryButton({ collapsed, hovering, focusOff, onMouseEnter, onMouseLeave }) {
    return (
        <div
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="cursor-pointer pl-0 hover:glass-p_0 glass-p_02 rounded-xl transition-all duration-300"
        >
            <div className={`rounded-xl flex items-center flex-row justify-center ${collapsed || hovering ? 'pl-0' : 'pl-5'} *:transition-all duration-300`}>
                <div className={`flex items-center ${collapsed ? "justify-center pr-0 gap-0" : `justify-between pr-4 ${hovering ? 'gap-3' : 'gap-0'}`} w-full transition-all`}>
                    <div
                        className={`pt-4 pb-4 flex relative items-center gap-3 ${collapsed ? "justify-center pl-0" : !hovering ? "pl-6 justify-baseline" : "pl-10 justify-baseline"} w-full transition-all duration-300`}
                        onClick={() => focusOff(!collapsed)}
                    >
                        <CollapseSidebarButton
                            collapsed={collapsed}
                            hovering={hovering}
                            onClick={(event) => {
                                event.stopPropagation()
                                focusOff(!collapsed)
                            }}
                        />
                        <Library className="w-6 h-6 shrink-0 text-white" aria-label="Biblioteca" />
                        <p className={`font-bold text-nowrap ${collapsed ? 'hidden' : 'block'}`}>Sua biblioteca</p>
                    </div>
                    <CreatePlaylistButton collapsed={collapsed} hovering={hovering} />
                </div>
            </div>
        </div>
    )
}

export default YourLibraryButton
