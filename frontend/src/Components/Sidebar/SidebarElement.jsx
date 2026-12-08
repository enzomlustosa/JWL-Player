import { Heart, Play } from 'lucide-react'
import { images } from '../../assets/js/assets'
import ELSD from '../../scripts/ELSD'

function SidebarElement({ collapsed, item, onPlay, onSelect }) {
    return (
        <div
            onClick={() => (onSelect ? onSelect(item) : onPlay?.(item))}
            className="group overflow-hidden flex flex-row truncate text-ellipsis w-[95%] pl-0.5 hover:bg-p_0/20 cursor-pointer transition-all duration-100 rounded-xl"
        >
            <div
                className="relative shrink-0"
                onClick={(e) => {
                    e.stopPropagation()
                    onPlay?.(item)
                }}
            >
                {item?.isFavorites && !item?.image ? (
                    <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-gradient-to-br from-p_0 via-p_01 to-p_03 group-hover:opacity-50 transition-all duration-100">
                        <Heart className="size-9 fill-white text-white" />
                    </div>
                ) : (
                    <img
                        src={item?.image || images.placeholder}
                        alt={item?.name || 'Capa'}
                        className="h-20 w-20 rounded-lg object-cover group-hover:bg-abw_0 group-hover:opacity-50 transition-all duration-100"
                    />
                )}
                <Play className="absolute inset-0 m-auto h-10 w-10 fill-current text-white opacity-0 group-hover:opacity-100 transition-all duration-100" aria-label="Reproduzir" />
            </div>
            <div className={`flex min-w-0 flex-col gap-2 overflow-hidden items-baseline justify-center ml-3 ${collapsed ? "opacity-0" : "opacity-100"} transition-all duration-200`}>
                {!collapsed && (
                    <>
                        <p className={`relative font-medium text-lg w-full truncate ${(item?.name?.length ?? 0) > 28 ? "hover:animate-marquee" : ""}`}>
                            {item?.name || ''}
                        </p>
                        <div className="flex flex-row gap-2 text-sm text-fg_03 truncate max-w-full">
                            <span>{item?.typeLabel || 'Playlist'}</span>
                            <span>•</span>
                            <span className="truncate">{item?.subtitle || ELSD.read("userName", "Usuário")}</span>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default SidebarElement
