import fs from 'fs'
import path from 'path'
import multer from 'multer'
import AppError from '../utils/AppError.js'

const uploadsRoot = process.env.UPLOADS_DIR
    ? path.resolve(process.env.UPLOADS_DIR)
    : path.resolve(import.meta.dirname, '../../uploads')
const coversDir = path.join(uploadsRoot, 'covers')
const tracksDir = path.join(uploadsRoot, 'tracks')

fs.mkdirSync(coversDir, { recursive: true })
fs.mkdirSync(tracksDir, { recursive: true })

const storage = multer.diskStorage({
    destination(req, file, cb) {
        if (file.mimetype.startsWith('audio/')) {
            cb(null, tracksDir)
            return
        }
        cb(null, coversDir)
    },
    filename(req, file, cb) {
        const ext = path.extname(file.originalname)
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
        cb(null, `${uniqueSuffix}${ext}`)
    },
})

function fileFilter(req, file, cb) {
    if (file.fieldname === 'audio') {
        if (!file.mimetype.startsWith('audio/')) {
            cb(new AppError('Arquivo de áudio inválido (envie MP3, WAV, OGG, etc.)', 400))
            return
        }
        cb(null, true)
        return
    }

    if (file.fieldname === 'cover' || file.fieldname === 'image') {
        if (!file.mimetype.startsWith('image/')) {
            cb(new AppError('Arquivo de imagem inválido', 400))
            return
        }
        cb(null, true)
        return
    }

    cb(null, true)
}

export const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024, // 50 MB
    },
})

export function getUploadedFileUrl(req, file) {
    if (!file) return undefined

    const folder = file.mimetype.startsWith('audio/') ? 'tracks' : 'covers'
    return `${req.protocol}://${req.get('host')}/uploads/${folder}/${file.filename}`
}

export async function deleteUploadedFileByUrl(fileUrl) {
    if (!fileUrl || typeof fileUrl !== 'string') return

    let pathname
    try {
        pathname = new URL(fileUrl, 'http://localhost').pathname
    } catch {
        return
    }

    const marker = '/uploads/'
    const idx = pathname.indexOf(marker)
    if (idx === -1) return

    const segments = pathname
        .slice(idx + marker.length)
        .split('/')
        .map((segment) => decodeURIComponent(segment))
    if (segments.length !== 2) return

    const [folder, filename] = segments
    if (!['covers', 'tracks'].includes(folder)) return
    if (!filename || filename === '.' || filename === '..' || /[\\/\0]/.test(filename)) return

    const resolvedPath = path.resolve(uploadsRoot, folder, filename)
    const relativePath = path.relative(uploadsRoot, resolvedPath)
    if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) return

    try {
        await fs.promises.unlink(resolvedPath)
    } catch (err) {
        if (err.code === 'ENOENT') return

        console.error('Erro ao remover arquivo físico:', {
            fileUrl,
            message: err.message,
        })
        throw err
    }
}
