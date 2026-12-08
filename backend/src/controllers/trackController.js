import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { serializeTrack } from '../utils/serializers.js'
import { deleteUploadedFileByUrl, getUploadedFileUrl } from '../config/upload.js'

export async function index(req, res) {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(500, Math.max(1, Number(req.query.limit) || 15))
    const search = (req.query.search || '').trim()

    const where = {
        deletedAt: null,
        ...(search ? { name: { contains: search } } : {}),
    }

    const [tracks, total] = await Promise.all([
        prisma.track.findMany({
            where,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { id: 'desc' },
            include: {
                artists: true,
                album: true,
            },
        }),
        prisma.track.count({ where }),
    ])

    res.json({
        tracks: tracks.map(serializeTrack),
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        },
    })
}

export async function show(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const track = await prisma.track.findFirst({
        where: { id, deletedAt: null },
        include: {
            artists: true,
            album: true,
        },
    })

    if (!track) {
        throw new AppError('Faixa não encontrada', 404)
    }

    res.json({ track: serializeTrack(track) })
}

export async function create(req, res) {
    const audioFile = req.files?.audio?.[0]
    const coverFile = req.files?.cover?.[0]

    const audioUrl = getUploadedFileUrl(req, audioFile) || req.body.audioUrl
    const imageUrl = getUploadedFileUrl(req, coverFile) || req.body.imageUrl

    if (!audioUrl) {
        throw new AppError('Envie um arquivo de áudio ou uma audioUrl', 400)
    }

    const { name, duration, albumId, accentColor, artistIds } = req.body

    const track = await prisma.track.create({
        data: {
            name,
            duration,
            albumId,
            audioUrl,
            imageUrl,
            accentColor,
            uploadedById: req.userId,
            ...(artistIds?.length
                ? { artists: { connect: artistIds.map((id) => ({ id })) } }
                : {}),
        },
        include: {
            artists: true,
            album: true,
        },
    })

    res.status(201).json({ track: serializeTrack(track) })
}

export async function update(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const existing = await prisma.track.findFirst({ where: { id, deletedAt: null } })
    if (!existing) {
        throw new AppError('Faixa não encontrada', 404)
    }

    const audioFile = req.files?.audio?.[0]
    const coverFile = req.files?.cover?.[0]

    const audioUrl = getUploadedFileUrl(req, audioFile) || req.body.audioUrl
    const imageUrl = getUploadedFileUrl(req, coverFile) || req.body.imageUrl
    const { name, duration, albumId, accentColor, artistIds } = req.body

    const track = await prisma.track.update({
        where: { id },
        data: {
            name,
            duration,
            albumId,
            accentColor,
            ...(audioUrl ? { audioUrl } : {}),
            ...(imageUrl ? { imageUrl } : {}),
            ...(artistIds !== undefined
                ? { artists: { set: artistIds.map((artistId) => ({ id: artistId })) } }
                : {}),
        },
        include: {
            artists: true,
            album: true,
        },
    })

    if (audioFile && existing.audioUrl && existing.audioUrl !== audioUrl) {
        await deleteUploadedFileByUrl(existing.audioUrl)
    }
    if (coverFile && existing.imageUrl && existing.imageUrl !== imageUrl) {
        await deleteUploadedFileByUrl(existing.imageUrl)
    }

    res.json({ track: serializeTrack(track) })
}

export async function remove(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const existing = await prisma.track.findFirst({ where: { id, deletedAt: null } })
    if (!existing) {
        throw new AppError('Faixa não encontrada', 404)
    }

    await deleteUploadedFileByUrl(existing.audioUrl)
    await deleteUploadedFileByUrl(existing.imageUrl)

    // Soft Delete: mantém o registro no MySQL com a data de exclusão e libera os arquivos físicos
    await prisma.track.update({
        where: { id },
        data: {
            deletedAt: new Date(),
            audioUrl: null,
            imageUrl: null,
        },
    })

    res.status(204).send()
}
