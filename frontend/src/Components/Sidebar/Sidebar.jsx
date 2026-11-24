
import React from 'react'
import SidebarElement from './SidebarElement'

// import { images } from '../../assets/js/assets'
import { ChevronLeft, Home, Library, LibraryBig, Plus, Search } from 'lucide-react'
import { albumsData } from '../../assets/mock/musicMockedData'
import SidebarLogo from './SidebarLogo'

// eslint-disable-next-line no-unused-vars
const Sidebar = ({ changeSong, moreInfoPopup, setMoreInfoPopup }) => {

  const [hoveringSidebarElements, setHoveringSidebarElements,] = React.useState(false)
  const [hovering, setHovering] = React.useState(false)
  const [hoveringInput, setHoveringInput] = React.useState(false)
  const [collapsed, setCollapsed] = React.useState(false)
  const [searching, setSearching] = React.useState(false)

  let searchInputRef = React.useRef(null);

  function isFirefox() {
    return navigator.userAgent.toLowerCase().includes('firefox');
  }

  function focusOn() {
    if (collapsed) {
      setCollapsed(false)
      return
    } else {
      if (!hoveringInput) {
        if (searching) {
          setCollapsed(true)
          return
        }
      }
    }
    if (searchInputRef.current) {
      setSearching(true)
      searchInputRef.current.focus();
    }
  };

  function focusOff(colapse = true) {
    setCollapsed(colapse)
    setSearching(false)
  }

  React.useEffect(() => {
    if (!collapsed && searching && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [collapsed, searching])

  return (
    <>
      <div className={`h-full ${collapsed ? "w-30" : "w-110"} hidden xl:flex justify-baseline items-baseline flex-col transition-all duration-300`}>
        <div className={`overflow-visible flex flex-row items-center cursor-pointer justify-center gap-1 text-p_0 text-center font-bold text-3xl select-none relative ${collapsed ? "left-5" : "left-5"} transition-[left] duration-300`}
          onClick={() => { setMoreInfoPopup(true) }}>
          {/* <a target="_blank" rel="noopener noreferrer" href="https://github.com/enzomlfiec"> */}
          {/* <img draggable={false} src={!collapsed ? images.logoJWL : images.logoIcon} className={`select-none h-16 mt-3 mb-1 hover:scale-105 p-2 transition-all duration-300`}
          /> */}
          <div className="mt-3 overflow-visible">
            <SidebarLogo
              collapsed={collapsed} />
          </div>
          {/* </a> */}
          {/* <p className={`relative top-1.5 ${collapsed ? "w-0" : "w-21"} transition-all duration-100 font-normal`}>JWL</p> */}
        </div>

        <div className={`select-none h-full p-2 flex-col overflow-hidden ${collapsed ? (hoveringSidebarElements ? "w-[5.8%]" : "w-[5%]") + 'text-[rgba(255,255,255,1.0)]' : 'w-full text-[rgba(255,255,255,1.0)] transition-all'} transition-all duration-300`}>
          <div className={`mb-2 glass-p_03 hover:glass-p_0 text-nowrap rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-around`}>
            <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : "justify-baseline"} p-5 pl75 ${collapsed ? '' : ''} `}>
              <Home className="w-6 h-6 shrink-0 text-white" aria-label="Início" />
              <p className={`font-bold ${collapsed ? 'hidden' : 'block'}`}>Início</p>
            </div>
          </div>
          <div className={`mb-2 glass-p_03 hover:glass-p_0 text-nowrap rounded-2xl justify-around flex flex-col cursor-pointer transition-all duration-300"`} onClick={() => focusOn()}>
            <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : "justify-baseline"}  p-5 pl75`}>
              <Search className="w-6 h-6 shrink-0 text-white" aria-label="Pesquisar" />
              <p className={`font-bold p-2 ${collapsed ? 'hidden' : 'block'} ${!searching ? "w-full flex" : "w-0 hidden"}`}>Pesquisar</p>
              <input ref={searchInputRef} type="text" className={`bg-fg_01 rounded-full flex p-2 pl-5 ${searching ? "w-full visible" : "w-[0%] invisible"} font-medium ${collapsed ? 'hidden' : 'block'} transition-all duration-300`} onMouseEnter={() => setHoveringInput(true)} onMouseLeave={() => setHoveringInput(false)}></input>
            </div>
          </div>
          <div className="h-[85%] rounded-xl overflow-hidden flex flex-col shrink-0">
            <div onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} className={`cursor-pointer ${hovering ? 'pl-' : 'pl-0'} hover:glass-p_0 glass-p_02 rounded-bl-xl rounded-tl transition-all duration-300`}>
              <div className={`rounded-xl flex items-center flex-row justify-center ${hovering ? 'pl-0' : 'pl75'}`}>
                <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between"}  w-full transition-all ${hovering ? 'gap-3' : 'gap-0'}`}>
                  <div className={`pt-4 pb-4 flex relative items-center gap-3 ${collapsed ? "justify-center" : !hovering ? "pl-6 justify-baseline" : "pl-10 justify-baseline"} w-full transition-all duration-300`} onClick={() => { focusOff(!collapsed) }}>
                    <button title="Recolher" className={`flex ${collapsed ? "absolute" : "absolute left-2"}  w-6 h-6 opacity-0 rotate-0 ${hovering ? 'right-15 cursor-pointer opacity-100' : 'opacity-0 right-9'} ${collapsed ? 'rotate-180' : ''} transition-all duration-300`}>
                      <ChevronLeft className="w-6 h-6 shrink-0 text-white" aria-label="Recolher biblioteca" />
                    </button>
                    {collapsed ? (
                      <Library className="w-6 h-6 shrink-0 text-white" aria-label="Biblioteca" />
                    ) : (
                      <LibraryBig className="w-6 h-6 shrink-0 text-white" aria-label="Biblioteca" />
                    )}
                    <p className={`font-bold text-nowrap ${collapsed ? 'hidden' : 'block'}`}>Sua biblioteca</p>
                  </div>
                  <button title="Criar playlist" className={`cursor-pointer glass ${collapsed ? 'hidden' : 'block'} ${hovering ? "opacity-100" : "opacity-0"} transition-all duration-300 rounded-full p-2`}>
                    <Plus className="w-6 h-6 shrink-0 text-white" aria-label="Criar playlist" />
                  </button>
                </div>
              </div>
            </div>
            <div className={`${isFirefox() ? "square-scroll" : ""} flex-1 ${hoveringSidebarElements ? "overflow-y-auto" : "overflow-y-hidden"}`}
              onMouseEnter={() => setHoveringSidebarElements(true)}
              onMouseLeave={() => setHoveringSidebarElements(false)}
            >
              <div className="flex flex-col items-start gap-2 mb-10 mt-2">
                {
                  // Array.from({ length: albumsData.length }).map(() => (
                  Array.from({ length: albumsData.length }).map((item, index) => (
                    <SidebarElement
                      key={index}
                      collapsed={collapsed}
                      item={item}
                      index={index}
                      changeSong={changeSong}
                    />
                  ))
                  // ))
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )

}
export default Sidebar