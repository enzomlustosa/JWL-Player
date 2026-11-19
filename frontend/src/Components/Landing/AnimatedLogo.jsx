import { images } from '../../assets/js/assets'
import './AnimatedLogo.css'

function AnimatedLogo({ progress = 0 }) {
    return (
        <div className="flex flex-row items-center relative justify-center shrink-0">
            {/* J */}
            <div
                className="grid place-items-center relative z-2"
                style={{
                    transform: `translateX(${progress * 32}px)`
                }}
            >
                <img src={images.J_Outline} className="h-14 w-max col-start-1 row-start-1" />
                <img src={images.J_Icon} className="h-14 w-max col-start-1 row-start-1 z-1" />
            </div>

            {/* WL */}
            <div
                className="grid place-items-center relative z-2"
                style={{
                    transform: `translateX(${progress * 32}px)`,
                    opacity: 1 - progress
                }}
            >
                <img src={images.WL_Outline} className="h-14 w-max col-start-1 row-start-1" />
                <img src={images.WL} className="h-14 w-max col-start-1 row-start-1 z-1" />
            </div>

            {/* Jewel */}
            <img
                src={images.jewel}
                className="h-14 w-max relative z-1"
                style={{
                    transform: `translateX(${-68 + progress * -32}px)`
                }}
            />
        </div>
    )
}

export default AnimatedLogo