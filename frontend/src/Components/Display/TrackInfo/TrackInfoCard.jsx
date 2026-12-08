import React from 'react'
import { images } from "../../../assets/js/assets"


function TrackInfoCard() {
    const [loading] = React.useState(true)

    return (
        <div className='shrink-0 
        rounded-xl border black hover:glass-p_0/50 border-white/0 border-l-white/0 glass-p_0/20 backdrop-blur-3xl 
        max-w-60 w-full p-2
        flex flex-col justify-center items-center 
        transition-all duration-200 cursor-pointer group'>
            {loading ? (
                <span className='glass-p_0 aspect-square rounded-lg min-w-55 h-full m-2 animate-pulse delay-500' />
            ) : (
                <img
                    src={images.placeholder}
                    alt=""
                    className='glass-black aspect-square rounded-lg min-w-55 h-full m-2 object-cover'
                />
            )}
            <div id="placeholder-text" className={`flex flex-col ${loading ? "gap-2" : ""} justify-center items-baseline w-full`}>
                <div className={`w-[90%] ${loading ? "h-3 rounded-full animate-pulse bg-p_0/30 text-transparent select-none" : ""}`}>Lorem, ipsum dolor sit amet</div>
                <div className={`w-[90%] ${loading ? "h-3 rounded-full animate-pulse bg-p_0/30 text-transparent select-none" : ""}`}>consectetur adipisicing elit.</div>
                <div className={`w-[90%] ${loading ? "h-3 rounded-full animate-pulse bg-p_0/30 text-transparent select-none" : ""}`}>Lorem ipsum dolor sit amet.</div>
                <div className={`w-[50%] ${loading ? "h-3 rounded-full animate-pulse bg-p_0/30 text-transparent select-none delay-500" : ""}`}>Título do álbum</div>
            </div>
        </div>
    )
}

export default TrackInfoCard
