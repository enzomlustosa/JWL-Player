import React from "react"
import { images } from "../../../assets/js/assets"


function TrackInfoBullet() {

    // eslint-disable-next-line no-unused-vars
    const [loading, setLoading] = React.useState(true)

    return (
        <div className='border hover:glass-p_0/50 border-white/0 border-l-white/0 backdrop-blur-3xl glass-p_0/20 w-full h-15 rounded-xl flex justify-baseline items-center transition-all duration-200 cursor-pointer group'>
            {loading ? (
                <span className='glass-p_0 aspect-square rounded-lg animate-pulse h-full mr-2 delay-500' />
            ) : (
                <img
                    src={images.placeholder}
                    className='glass-black h-full w-15 aspect-square rounded-lg object-cover mr-2'
                />
            )}
            <div id="placeholder-text" className={`flex flex-col ${loading ? "gap-3" : ""} justify-baseline items-baseline  w-full min-w-0 overflow-hidden`}>
                <div className={`w-[90%] truncate flex items-center font-medium ${loading ? "rounded full animate-pulse bg-p_0/30 h-3 text-black/0 select-none" : "bg-transparent"}`}>Lorem, ipsum dolor sit amet</div>
                <div className={`w-[90%] truncate flex items-center font-medium ${loading ? "rounded full animate-pulse bg-p_0/30 h-3 text-black/0 select-none" : "bg-transparent"}`}>consectetur adipisicing elit.</div>
            </div>
        </div>
    )
}

export default TrackInfoBullet
