import BackButton from './Buttons/BackButton'
import ForwardButton from './Buttons/ForwardButton'
import MyProfile from './Buttons/MyProfile'

function NavBar() {
    return (
        <header className="flex flex-row justify-between items-center p-3 rounded-xl mb-5">
            <div id="buttons" className="flex flex-row gap-2">
                <BackButton />
                <ForwardButton />
            </div>
            <MyProfile />
        </header>
    )
}

export default NavBar
