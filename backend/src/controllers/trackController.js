import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { serializeTrack } from '../utils/serializers.js'
import { deleteUploadedFileByUrl, getUploadedFileUrl } from '../config/upload.js'

export async function index(req, res) {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(500, Math.max(1, Number(req.query.limit) || 15))
    const search = (req.query.search || '').trim()

    const visibilityFilter = req.userId
        ? { OR: [{ isPublic: true }, { uploadedById: req.userId }] }
        : { isPublic: true }

    const where = search
        ? { AND: [{ deletedAt: null }, visibilityFilter, { name: { contains: search } }] }
        : { AND: [{ deletedAt: null }, visibilityFilter] }

    const [tracks, total] = await Promise.all([
        prisma.track.findMany({
            where,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { id: 'desc' },
            include: {
                artists: true,
                album: true,
                uploadedBy: true,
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
            uploadedBy: true,
        },
    })

    if (!track) {
        throw new AppError('Faixa não encontrada', 404)
    }

    if (!track.isPublic && track.uploadedById !== req.userId) {
        throw new AppError('Você não tem permissão para acessar esta faixa', 403)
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

    const { name, duration, albumId, accentColor, isPublic, artistIds } = req.body

    let trackOrder = 0
    if (albumId) {
        const currentOrder = await prisma.track.aggregate({
            where: { albumId, deletedAt: null },
            _max: { trackOrder: true },
        })
        trackOrder = (currentOrder._max.trackOrder ?? -1) + 1
    }

    const track = await prisma.track.create({
        data: {
            name,
            duration,
            albumId,
            trackOrder,
            audioUrl,
            imageUrl,
            accentColor,
            isPublic: isPublic ?? true,
            uploadedById: req.userId,
            ...(artistIds?.length
                ? { artists: { connect: artistIds.map((id) => ({ id })) } }
                : {}),
        },
        include: {
            artists: true,
            album: true,
            uploadedBy: true,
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

    if (existing.uploadedById && existing.uploadedById !== req.userId) {
        throw new AppError('Somente quem criou esta faixa pode editá-la', 403)
    }

    const audioFile = req.files?.audio?.[0]
    const coverFile = req.files?.cover?.[0]

    const audioUrl = getUploadedFileUrl(req, audioFile) || req.body.audioUrl
    const imageUrl = getUploadedFileUrl(req, coverFile) || req.body.imageUrl
    const { name, duration, albumId, accentColor, isPublic, artistIds } = req.body

    let trackOrder = existing.trackOrder
    if (albumId !== undefined && albumId !== existing.albumId && albumId) {
        const currentOrder = await prisma.track.aggregate({
            where: { albumId, deletedAt: null },
            _max: { trackOrder: true },
        })
        trackOrder = (currentOrder._max.trackOrder ?? -1) + 1
    }

    const track = await prisma.track.update({
        where: { id },
        data: {
            name,
            duration,
            albumId,
            trackOrder,
            accentColor,
            ...(isPublic !== undefined ? { isPublic } : {}),
            ...(audioUrl ? { audioUrl } : {}),
            ...(imageUrl ? { imageUrl } : {}),
            ...(artistIds !== undefined
                ? { artists: { set: artistIds.map((artistId) => ({ id: artistId })) } }
                : {}),
        },
        include: {
            artists: true,
            album: true,
            uploadedBy: true,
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

    if (existing.uploadedById && existing.uploadedById !== req.userId) {
        throw new AppError('Somente quem criou esta faixa pode excluí-la', 403)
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
