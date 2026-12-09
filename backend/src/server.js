import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import express from 'express'
import cors from 'cors'
import errorHandler from './middlewares/errorHandler.js'
import authRoutes from './routes/authRoutes.js'
import artistRoutes from './routes/artistRoutes.js'
import albumRoutes from './routes/albumRoutes.js'
import trackRoutes from './routes/trackRoutes.js'
import playlistRoutes from './routes/playlistRoutes.js'

const app = express()
const PORT = process.env.PORT || 3000

app.set('trust proxy', 1)

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)

app.use(cors({
    origin(origin, callback) {
        if (!origin) return callback(null, true)
        const normalized = origin.replace(/\/+$/, '')
        if (allowedOrigins.includes('*') || allowedOrigins.includes(normalized)) {
            return callback(null, true)
        }
        return callback(new Error(`Origem não permitida pelo CORS: ${origin}`))
    },
}))
const uploadsDir = process.env.UPLOADS_DIR
    ? path.resolve(process.env.UPLOADS_DIR)
    : path.resolve(import.meta.dirname, '../uploads')
fs.mkdirSync(uploadsDir, { recursive: true })

app.use(express.json())
app.use('/uploads', express.static(uploadsDir))

app.get('/health', (req, res) => {
    res.json({ ok: true, message: 'JWL API rodando!' })
})

app.use('/auth', authRoutes)
app.use('/artists', artistRoutes)
app.use('/albums', albumRoutes)
app.use('/tracks', trackRoutes)
app.use('/playlists', playlistRoutes)

app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' })
})

app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})