import { ZodError } from 'zod'
import multer from 'multer'
import AppError from '../utils/AppError.js'

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
    if (err instanceof ZodError) {
        return res.status(400).json({
            error: 'Dados inválidos',
            details: err.issues.map((issue) => ({
                field: issue.path.join('.'),
                message: issue.message,
            })),
        })
    }

    if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: `Erro no upload: ${err.message}` })
    }

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: err.message })
    }

    // Erros comuns do Prisma (registro não encontrado ou campo único duplicado)
    if (err?.code === 'P2025') {
        return res.status(404).json({ error: 'Registro não encontrado' })
    }

    if (err?.code === 'P2002') {
        return res.status(409).json({ error: 'Registro já cadastrado com esses dados' })
    }

    console.error(err)
    return res.status(500).json({ error: 'Erro interno do servidor' })
}

export default errorHandler
