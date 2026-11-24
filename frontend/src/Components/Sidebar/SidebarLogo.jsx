import React from 'react'
import { images } from '../../assets/js/assets'
// import { icons } from '../../assets/js/icons'

function SidebarLogo({ collapsed }) {
    return (
        // <img draggable={false} src={!collapsed ? images.logoJWL : images.logoIcon} className={`select-none h-14 w-max mt-3 mb-1 hover:scale-105 p-2 transition-all duration-300`}/>
        <div className={`flex flex-row items-center relative justify-center ${collapsed ? "right-9" : ""} w-max shrink-0 transition-all duration-500`}>
            {/* J */}
            <div id="J" className={`grid h-14 w-14 shrink-0 place-items-center relative z-2 ${!collapsed ? "left-0" : "left-8"} transition-all duration-300 `}>
                <img src={images.J_Outline} className="h-14 w-14 object-contain col-start-1 row-start-1 " />
                <img src={images.J_Icon} className="h-14 w-14 object-contain col-start-1 row-start-1 z-1" />
            </div>

            {/* WL */}
            <div id="WL" className={`grid place-items-center relative ${!collapsed ? "opacity-100 right-3" : "opacity-0 right-10"} z-1 transition-[right,opacity] duration-[1000ms,500ms] `}>
                <img src={images.WL_Outline} className="h-14 w-max col-start-1 row-start-1 " />
                <img src={images.WL} className="h-14 w-max col-start-1 row-start-1 z-1" />
            </div>

            <img src={images.jewel} className={`h-14 w-max relative z-0 ${!collapsed ? "right-17 duration-300" : "right-25 duration-1000"} transition-all`} />
        </div>
    )
}

export default SidebarLogo