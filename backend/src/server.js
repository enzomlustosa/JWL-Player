import 'dotenv/config'
import express from 'express'
import cors from 'cors'

import 'dotenv/config'
import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }))
app.use(express.json())

app.get('/health', (req, res) => {
    res.json({ ok: true, message: 'JWL API rodando!' })
})