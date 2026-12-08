import { Search } from 'lucide-react'

function SearchButton({ collapsed, searching, searchInputRef, focusOn, setHoveringInput, searchQuery = '', setSearchQuery }) {
    return (
        <div
            className="mb-2 glass-p_03 hover:glass-p_0 text-nowrap rounded-2xl justify-around flex flex-col cursor-pointer transition-all duration-300"
            onClick={focusOn}
        >
            <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : "justify-baseline"} p-5 pl75`}>
                <Search className="w-6 h-6 shrink-0 text-white" aria-label="Pesquisar" />
                <p className={`font-bold p-2 ${collapsed ? 'hidden' : 'block'} ${!searching ? "w-full flex" : "w-0 hidden"}`}>Pesquisar</p>
                <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery?.(e.target.value)}
                    placeholder="Buscar na biblioteca..."
                    className={`bg-black/60 rounded-full flex p-2 pl-5 ${searching ? "w-full visible" : "w-[0%] invisible"} font-medium ${collapsed ? 'hidden' : 'block'} transition-all duration-300 focus:outline-none`}
                    onMouseEnter={() => setHoveringInput(true)}
                    onMouseLeave={() => setHoveringInput(false)}
                />
            </div>
        </div>
    )
}

export default SearchButton
