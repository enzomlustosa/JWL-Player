import { Route, Routes } from 'react-router-dom'
import DisplayHome from './DisplayHome'
import DisplayTemplate from './DisplayTemplate'

function DisplayRoute() {
    return (
        <Routes>
            <Route index element={<DisplayHome />} />
            <Route path="template" element={<DisplayTemplate />} />
            {/* Adicione novos Displays aqui, ex:
            <Route path="album/:id" element={<DisplayAlbum />} />
            <Route path="playlist/:id" element={<DisplayPlaylist />} />
            */}
            <Route path="*" element={<DisplayHome />} />
        </Routes>
    )
}

export default DisplayRoute