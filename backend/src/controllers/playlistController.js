import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { serializePlaylist } from '../utils/serializers.js'
import { getUploadedFileUrl } from '../config/upload.js'

const playlistInclude = {
    user: true,
    playlistTracks: {
        where: {
            track: { deletedAt: null },
        },
        include: {
            track: {
                include: {
                    artists: true,
                    album: true,
                },
            },
        },
    },
}

export async function index(req, res) {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 15))
    const search = (req.query.search || '').trim()

    const where = search ? { name: { contains: search } } : undefined

    const [playlists, total] = await Promise.all([
        prisma.playlist.findMany({
            where,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { id: 'desc' },
            include: playlistInclude,
        }),
        prisma.playlist.count({ where }),
    ])

    res.json({
        playlists: playlists.map(serializePlaylist),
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

    const playlist = await prisma.playlist.findUnique({
        where: { id },
        include: playlistInclude,
    })

    if (!playlist) {
        throw new AppError('Playlist não encontrada', 404)
    }

    res.json({ playlist: serializePlaylist(playlist) })
}

export async function create(req, res) {
    const imageUrl = getUploadedFileUrl(req, req.file) || req.body.imageUrl
    const { name, description, isPublic } = req.body

    const playlist = await prisma.playlist.create({
        data: {
            name,
            description,
            isPublic,
            imageUrl,
            userId: req.userId,
        },
        include: playlistInclude,
    })

    res.status(201).json({ playlist: serializePlaylist(playlist) })
}

export async function update(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const existing = await prisma.playlist.findUnique({ where: { id } })
    if (!existing) {
        throw new AppError('Playlist não encontrada', 404)
    }

    if (existing.userId !== req.userId) {
        throw new AppError('Você não tem permissão para editar esta playlist', 403)
    }

    const imageUrl = getUploadedFileUrl(req, req.file) || req.body.imageUrl
    const { name, description, isPublic } = req.body

    const playlist = await prisma.playlist.update({
        where: { id },
        data: {
            name,
            description,
            isPublic,
            ...(imageUrl ? { imageUrl } : {}),
        },
        include: playlistInclude,
    })

    res.json({ playlist: serializePlaylist(playlist) })
}

export async function remove(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const existing = await prisma.playlist.findUnique({ where: { id } })
    if (!existing) {
        throw new AppError('Playlist não encontrada', 404)
    }

    if (existing.userId !== req.userId) {
        throw new AppError('Você não tem permissão para excluir esta playlist', 403)
    }

    await prisma.playlistTrack.deleteMany({ where: { playlistId: id } })
    await prisma.playlist.delete({ where: { id } })

    res.status(204).send()
}

export async function addTrack(req, res) {
    const playlistId = Number(req.params.id)
    const { trackId } = req.body

    if (!Number.isInteger(playlistId)) {
        throw new AppError('ID de playlist inválido', 400)
    }

    const playlist = await prisma.playlist.findUnique({ where: { id: playlistId } })
    if (!playlist) {
        throw new AppError('Playlist não encontrada', 404)
    }

    const track = await prisma.track.findFirst({ where: { id: trackId, deletedAt: null } })
    if (!track) {
        throw new AppError('Faixa não encontrada', 404)
    }

    await prisma.playlistTrack.upsert({
        where: {
            playlistId_trackId: { playlistId, trackId },
        },
        update: {},
        create: {
            playlistId,
            trackId,
            createdById: req.userId,
        },
    })

    const updated = await prisma.playlist.findUnique({
        where: { id: playlistId },
        include: playlistInclude,
    })

    res.status(201).json({ playlist: serializePlaylist(updated) })
}

export async function removeTrack(req, res) {
    const playlistId = Number(req.params.id)
    const trackId = Number(req.params.trackId)

    if (!Number.isInteger(playlistId) || !Number.isInteger(trackId)) {
        throw new AppError('IDs inválidos', 400)
    }

    await prisma.playlistTrack.delete({
        where: {
            playlistId_trackId: { playlistId, trackId },
        },
    })

    res.status(204).send()
}
