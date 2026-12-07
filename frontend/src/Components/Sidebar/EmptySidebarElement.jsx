import React from 'react'
import { Plus, Library } from 'lucide-react'
// import CreatePlaylistButton from './CreatePlaylistButton'

function EmptySidebarElement({ collapsed }) {
    return (
        <div className={`flex flex-col justify-center items-center gap-2 h-full w-full ${collapsed ? "opacity-0 hidden" : "opacity-20 block"} transition-all duration-600`}>
            <p className={`text-sm text-abw/20 font-semibold`}>
                Nenhum álbum encontrado...
            </p>
            <div className={`flex flex-row items-center justify-center gap-1 text-sm text-abw/20 w-full h-full font-semibold`}>
                Clicke no botão
                <span className="glass-white rounded-full bg-p_03/20 mx-2 p-1"><Plus /></span>
                em
                <span className="text-white ml-2 p-0 flex flex-row">"<Library className='size-6 m-0' /></span>
                Sua Biblioteca"
            </div>
        </div>
    )
}

export default EmptySidebarElement
