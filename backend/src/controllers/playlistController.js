import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { serializePlaylist } from '../utils/serializers.js'
import { deleteUploadedFileByUrl, getUploadedFileUrl } from '../config/upload.js'

const playlistInclude = {
    user: true,
    playlistTracks: {
        where: {
            track: { deletedAt: null },
        },
        orderBy: { createdAt: 'asc' },
        include: {
            track: {
                include: {
                    artists: true,
                    album: true,
                        uploadedBy: true,
                },
            },
        },
    },
}

const pendingFavorites = new Map()

export async function ensureFavoritesPlaylist(userId) {
    if (!userId) return null

    if (pendingFavorites.has(userId)) {
        return pendingFavorites.get(userId)
    }

    const task = (async () => {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { id: true },
        })
        if (!user) return null

        let favorites = await prisma.playlist.findFirst({
            where: { userId, isFavorites: true },
            include: playlistInclude,
        })

        if (!favorites) {
            favorites = await prisma.playlist.create({
                data: {
                    name: 'Meus Favoritos',
                    description: 'Suas músicas curtidas',
                    isPublic: false,
                    isFavorites: true,
                    userId,
                },
                include: playlistInclude,
            })
        }

        return favorites
    })()

    pendingFavorites.set(userId, task)
    try {
        return await task
    } finally {
        pendingFavorites.delete(userId)
    }
}

export async function index(req, res) {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(500, Math.max(1, Number(req.query.limit) || 15))
    const search = (req.query.search || '').trim()

    if (req.userId) {
        await ensureFavoritesPlaylist(req.userId)
    }

    const visibilityFilter = req.userId
        ? {
            OR: [
                { isFavorites: false, isPublic: true },
                { userId: req.userId },
            ],
        }
        : { isFavorites: false, isPublic: true }

    const where = search
        ? { AND: [visibilityFilter, { name: { contains: search } }] }
        : visibilityFilter

    const [playlists, total] = await Promise.all([
        prisma.playlist.findMany({
            where,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: [{ isFavorites: 'desc' }, { id: 'desc' }],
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

    if ((playlist.isFavorites || !playlist.isPublic) && playlist.userId !== req.userId) {
        throw new AppError('Você não tem permissão para acessar esta playlist', 403)
    }

    res.json({ playlist: serializePlaylist(playlist) })
}

export async function getFavorites(req, res) {
    const playlist = await ensureFavoritesPlaylist(req.userId)
    if (!playlist) {
        throw new AppError('Usuário não encontrado', 404)
    }

    res.json({ playlist: serializePlaylist(playlist) })
}

export async function toggleFavorite(req, res) {
    const trackId = Number(req.body.trackId)
    if (!Number.isInteger(trackId) || trackId <= 0) {
        throw new AppError('trackId inválido', 400)
    }

    const track = await prisma.track.findFirst({ where: { id: trackId, deletedAt: null } })
    if (!track) {
        throw new AppError('Faixa não encontrada', 404)
    }

    const favorites = await ensureFavoritesPlaylist(req.userId)
    if (!favorites) {
        throw new AppError('Sessão inválida. Faça login novamente.', 401)
    }

    const existing = await prisma.playlistTrack.findUnique({
        where: {
            playlistId_trackId: {
                playlistId: favorites.id,
                trackId,
            },
        },
    })

    let liked = false
    if (existing) {
        await prisma.playlistTrack.delete({
            where: {
                playlistId_trackId: {
                    playlistId: favorites.id,
                    trackId,
                },
            },
        })
        liked = false
    } else {
        await prisma.playlistTrack.create({
            data: {
                playlistId: favorites.id,
                trackId,
                createdById: req.userId,
            },
        })
        liked = true
    }

    const updated = await prisma.playlist.findUnique({
        where: { id: favorites.id },
        include: playlistInclude,
    })

    res.json({
        liked,
        playlist: serializePlaylist(updated),
    })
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

    if (existing.isFavorites) {
        throw new AppError('A playlist Meus Favoritos não pode ser editada', 403)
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

    if (req.file && existing.imageUrl && existing.imageUrl !== imageUrl) {
        await deleteUploadedFileByUrl(existing.imageUrl)
    }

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

    if (existing.isFavorites) {
        throw new AppError('A playlist Meus Favoritos não pode ser excluída', 403)
    }

    await deleteUploadedFileByUrl(existing.imageUrl)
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

    if (playlist.userId !== req.userId) {
        throw new AppError('Você não tem permissão para alterar esta playlist', 403)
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

    const playlist = await prisma.playlist.findUnique({ where: { id: playlistId } })
    if (!playlist) {
        throw new AppError('Playlist não encontrada', 404)
    }

    if (playlist.userId !== req.userId) {
        throw new AppError('Você não tem permissão para alterar esta playlist', 403)
    }

    await prisma.playlistTrack.deleteMany({
        where: { playlistId, trackId },
    })

    res.status(204).send()
}
