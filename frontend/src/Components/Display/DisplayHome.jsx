import TrackInfoBullet from './TrackInfo/TrackInfoBullet'
import TrackInfoCardTrain from './TrackInfo/TrackInfoCardTrain'
import DisplayTemplate from './DisplayTemplate'
import { useUIContext } from '../Contexts/UI/UIContext'

function getTimeOfDay(hour = new Date().getHours()) {
    if (hour >= 18 || hour < 6) return "Boa noite"
    if (hour < 12) return "Bom dia"
    return "Boa tarde"
}

function DisplayHome() {
    const { userName } = useUIContext()

    return (
        <DisplayTemplate>
            <h1 className='text-3xl font-bold mb-5'>
                {getTimeOfDay()}, {userName}
            </h1>

            <div className='grid grid-cols-2 xl:grid-cols-4 gap-4 mb-5'>
                {[...Array(8)].map((_, i) => (
                    <TrackInfoBullet key={i} />
                ))}
            </div>

            <h2 className='text-2xl font-bold mb-5'>
                Recomendados para você
            </h2>

            <TrackInfoCardTrain />
            <TrackInfoCardTrain />
            <TrackInfoCardTrain />
            <TrackInfoCardTrain />
        </DisplayTemplate>
    )
}

export default DisplayHome