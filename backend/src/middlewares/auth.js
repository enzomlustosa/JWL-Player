import jwt from 'jsonwebtoken'
import AppError from '../utils/AppError.js'

function auth(req, res, next) {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new AppError('Token não fornecido', 401)
    }

    const token = authHeader.split(' ')[1]

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded.userId
        next()
    } catch {
        throw new AppError('Token inválido ou expirado', 401)
    }
}

export function optionalAuth(req, res, next) {
    const authHeader = req.headers.authorization

    if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1]
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            req.userId = decoded.userId
        } catch {
            // Token inválido ou expirado — segue como requisição pública
        }
    }

    next()
}

export default auth
