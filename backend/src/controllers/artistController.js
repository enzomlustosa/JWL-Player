import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { serializeAlbum, serializeArtist, serializeTrack } from '../utils/serializers.js'
import { deleteUploadedFileByUrl, getUploadedFileUrl } from '../config/upload.js'

export async function index(req, res) {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(500, Math.max(1, Number(req.query.limit) || 15))
    const search = (req.query.search || '').trim()

    const where = search ? { name: { contains: search } } : undefined

    const [artists, total] = await Promise.all([
        prisma.artist.findMany({
            where,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { id: 'desc' },
        }),
        prisma.artist.count({ where }),
    ])

    res.json({
        artists: artists.map(serializeArtist),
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

    const artist = await prisma.artist.findUnique({
        where: { id },
        include: {
            albums: true,
            tracks: {
                where: { deletedAt: null },
            },
        },
    })

    if (!artist) {
        throw new AppError('Artista não encontrado', 404)
    }

    res.json({
        artist: {
            ...serializeArtist(artist),
            albums: artist.albums.map(serializeAlbum),
            tracks: artist.tracks.map(serializeTrack),
        },
    })
}

export async function create(req, res) {
    const imageUrl = getUploadedFileUrl(req, req.file) || req.body.imageUrl
    const { name, bio, accentColor, albumIds, tracksIds } = req.body

    const artist = await prisma.artist.create({
        data: {
            name,
            bio,
            accentColor,
            imageUrl,
            ...(albumIds?.length
                ? { albums: { connect: albumIds.map((id) => ({ id })) } }
                : {}),
            ...(tracksIds?.length
                ? { tracks: { connect: tracksIds.map((id) => ({ id })) } }
                : {}),
        },
    })

    res.status(201).json({ artist: serializeArtist(artist) })
}

export async function update(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const existing = await prisma.artist.findUnique({ where: { id } })
    if (!existing) {
        throw new AppError('Artista não encontrado', 404)
    }

    const imageUrl = getUploadedFileUrl(req, req.file) || req.body.imageUrl
    const { name, bio, accentColor, albumIds, tracksIds } = req.body

    const artist = await prisma.artist.update({
        where: { id },
        data: {
            name,
            bio,
            accentColor,
            ...(imageUrl ? { imageUrl } : {}),
            ...(albumIds !== undefined
                ? { albums: { set: albumIds.map((albumId) => ({ id: albumId })) } }
                : {}),
            ...(tracksIds !== undefined
                ? { tracks: { set: tracksIds.map((trackId) => ({ id: trackId })) } }
                : {}),
        },
    })

    if (req.file && existing.imageUrl && existing.imageUrl !== imageUrl) {
        await deleteUploadedFileByUrl(existing.imageUrl)
    }

    res.json({ artist: serializeArtist(artist) })
}

export async function remove(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const existing = await prisma.artist.findUnique({ where: { id } })
    if (!existing) {
        throw new AppError('Artista não encontrado', 404)
    }

    await deleteUploadedFileByUrl(existing.imageUrl)
    await prisma.artist.delete({ where: { id } })
    res.status(204).send()
}
