import React from 'react'
import { images } from '../../../assets/js/assets'
import ContextMenu from '../../ContextMenu/ContextMenu'

function MyProfile() {
    const [contextMenuOpen, setContextMenuOpen] = React.useState(false)
    const [contextMenuPosition, setContextMenuPosition] = React.useState({
        x: 0, y: 0
    })

    const profileRef = React.useRef(null)

    function handleProfileClick() {
        const rect = profileRef.current.getBoundingClientRect()

        setContextMenuPosition({
            x: rect.left,
            y: rect.bottom
        })

        setContextMenuOpen(!contextMenuOpen)
    }

    return (
        <>
            <img
                className="w-10 h-10 rounded-full bg-bg_02 border-fg_0/36 border-double hover:border-solid border-6 hover:border-abw_1/25 hover:bg-abw_0/0 transition-all duration-300 cursor-pointer"
                src={images.defaultPFP}
                alt="Foto de perfil"
                ref={profileRef}
                onClick={handleProfileClick}
            />

            {contextMenuOpen && (
                <ContextMenu
                    position={contextMenuPosition}
                    onClose={() => setContextMenuOpen(false)}
                />
            )}
        </>
    )
}

export default MyProfile
