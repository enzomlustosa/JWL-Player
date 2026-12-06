// eslint-disable-next-line no-unused-vars
import React from 'react'
import { Play } from 'lucide-react'
import { images } from '../../assets/js/assets'
import ELSD from '../../scripts/ELSD'

// eslint-disable-next-line no-unused-vars
const SidebarElement = ({ collapsed, item, index, changeSong }) => {

    return (
        <>
            {/* <p>{collapsed ? "COLLAPSED" : "NOT COLLAPSED"}</p> */}
            <div className={`group overflow-hidden flex flex-row truncate text-ellipsis w-[95%] pl-0.5 ${collapsed ? "mb-0" : "mb-0"} hover:bg-p_0/20 cursor-pointer transition-all duration-100 rounded-xl`}
            >
                <div className='relative shrink-0 '
                    onClick={() => {
                        const firstTrackIndex = item?.trackList?.[0]
                        if (firstTrackIndex !== undefined) {
                            changeSong(firstTrackIndex)
                        }
                    }}
                >
                    <img src={item?.image || images.placeholder} className='h-20 w-20 rounded-lg group-hover:bg-abw_0 group-hover:opacity-50 transition-all duration-100' />
                    <Play className='absolute inset-0 m-auto h-10 w-10 fill-current text-white opacity-0 group-hover:opacity-100 transition-all duration-100' aria-label="Reproduzir" />
                </div>
                <div className={`flex min-w-0 flex-col gap-2 overflow-hidden items-baseline justify-center ml-3 ${collapsed ? "opacity-0" : "opacity-100"} transition-all duration-200`}>
                    {
                        !collapsed &&
                        <>
                            <p className={`relative font-medium text-lg w-full ${(item?.name?.length ?? 0) > 28 ? "hover:animate-marquee" : ""}`}>{item?.name || ''}</p>
                            <div className='flex flex-row gap-2'>
                                <p className={`text-fg_03`}>Playlist</p>
                                <p className={`text-fg_03`}>•</p>
                                <p className={`text-fg_03`}>{ELSD.read("userName", "Nome de usuário")}</p>
                            </div>
                        </>
                    }
                </div>
            </div>
        </>
    )
}

export default SidebarElement
