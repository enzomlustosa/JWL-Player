import { useNavigate } from 'react-router-dom'
import { useUIContext } from '../Contexts/UI/UIContext'
import { usePlayerContext } from '../Contexts/Player/PlayerContext'

function ContextMenu({ position = { x: 0, y: 0 }, onClose }) {
    const navigate = useNavigate()
    const { setShowAccountModal, userName } = useUIContext()
    const { resetPlayer } = usePlayerContext()

    function handleAccountClick() {
        setShowAccountModal(true)
        onClose?.()
    }

    function handleSupportClick() {
        onClose?.()
    }

    function handleSettingsClick() {
        onClose?.()
        navigate('/settings')
    }

    function handleLogoutClick() {
        resetPlayer()
        localStorage.removeItem('token')
        onClose?.()
        navigate('/', { replace: true })
    }

    return (
        <div
            className="text-abw_1 font-medium gap-2 absolute w-75 p-2 select-none border-fg_0/25 border rounded-md bg-bg_02 z-67 flex items-center justify-baseline flex-col overflow-hidden"
            style={{
                left: position.x - (75 * 3.5),
                top: position.y
            }}
        >
            <span
                onClick={handleAccountClick}
                className="w-full py-2 hover:bg-bg_03 rounded px-2 flex justify-between flex-row cursor-pointer transition-colors"
            >
                Conta
            </span>

            <span
                onClick={handleSupportClick}
                className="w-full py-2 hover:bg-bg_03 rounded px-2 flex justify-between flex-row cursor-pointer transition-colors"
            >
                Suporte
            </span>

            <span
                onClick={handleSettingsClick}
                className="w-full py-2 hover:bg-bg_03 rounded px-2 flex justify-between flex-row cursor-pointer transition-colors"
            >
                Configurações
            </span>

            <span
                onClick={handleLogoutClick}
                className="w-full py-2 hover:bg-bg_03 rounded px-2 flex justify-between flex-row cursor-pointer transition-colors"
            >
                Sair de {userName}
            </span>
        </div>
    )
}

export default ContextMenu
