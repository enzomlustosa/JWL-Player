import { Library, LibraryBig } from 'lucide-react'
import CollapseSidebarButton from './CollapseSidebarButton'
import CreatePlaylistButton from './CreatePlaylistButton'

function YourLibraryButton({ collapsed, hovering, focusOff, onMouseEnter, onMouseLeave }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`cursor-pointer ${hovering ? 'pl-' : 'pl-0'} hover:glass-p_0 glass-p_02 rounded-bl-xl rounded-tl transition-all duration-300`}
    >
      <div className={`rounded-xl flex items-center flex-row justify-center ${hovering ? 'pl-0' : 'pl75'}`}>
        <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between"} w-full pr-4 transition-all ${hovering ? 'gap-3' : 'gap-0'}`}>
          <div
            className={`pt-4 pb-4 flex relative items-center gap-3 ${collapsed ? "justify-center" : !hovering ? "pl-6 justify-baseline" : "pl-10 justify-baseline"} w-full transition-all duration-300`}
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
            {collapsed ? (
              <Library className="w-6 h-6 shrink-0 text-white" aria-label="Biblioteca" />
            ) : (
              <LibraryBig className="w-6 h-6 shrink-0 text-white" aria-label="Biblioteca" />
            )}
            <p className={`font-bold text-nowrap ${collapsed ? 'hidden' : 'block'}`}>Sua biblioteca</p>
          </div>
          <CreatePlaylistButton collapsed={collapsed} hovering={hovering} />
        </div>
      </div>
    </div>
  )
}

export default YourLibraryButton
