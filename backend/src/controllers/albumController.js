import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { serializeAlbum } from '../utils/serializers.js'
import { deleteUploadedFileByUrl, getUploadedFileUrl } from '../config/upload.js'

export async function index(req, res) {
    const page = Math.max(1, Number(req.query.page) || 1)
    const limit = Math.min(500, Math.max(1, Number(req.query.limit) || 15))
    const search = (req.query.search || '').trim()

    const where = search ? { name: { contains: search } } : undefined

    const [albums, total] = await Promise.all([
        prisma.album.findMany({
            where,
            skip: (page - 1) * limit,
            take: limit,
            orderBy: { id: 'desc' },
            include: {
                artists: true,
                tracks: {
                    where: { deletedAt: null },
                    orderBy: { id: 'asc' },
                    include: { artists: true },
                },
            },
        }),
        prisma.album.count({ where }),
    ])

    res.json({
        albums: albums.map(serializeAlbum),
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

    const album = await prisma.album.findUnique({
        where: { id },
        include: {
            artists: true,
            tracks: {
                where: { deletedAt: null },
                orderBy: { id: 'asc' },
                include: { artists: true },
            },
        },
    })

    if (!album) {
        throw new AppError('Álbum não encontrado', 404)
    }

    res.json({ album: serializeAlbum(album) })
}

export async function create(req, res) {
    const imageUrl = getUploadedFileUrl(req, req.file) || req.body.imageUrl
    const { name, accentColor, artistIds } = req.body

    const album = await prisma.album.create({
        data: {
            name: name.trim(),
            accentColor,
            imageUrl,
            uploadedById: req.userId,
            ...(artistIds?.length
                ? { artists: { connect: artistIds.map((id) => ({ id })) } }
                : {}),
        },
        include: {
            artists: true,
            tracks: true,
        },
    })

    res.status(201).json({ album: serializeAlbum(album) })
}

export async function update(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const existing = await prisma.album.findUnique({ where: { id } })
    if (!existing) {
        throw new AppError('Álbum não encontrado', 404)
    }

    const imageUrl = getUploadedFileUrl(req, req.file) || req.body.imageUrl
    const { name, accentColor, artistIds } = req.body

    const album = await prisma.album.update({
        where: { id },
        data: {
            name,
            accentColor,
            ...(imageUrl ? { imageUrl } : {}),
            ...(artistIds !== undefined
                ? { artists: { set: artistIds.map((artistId) => ({ id: artistId })) } }
                : {}),
        },
        include: {
            artists: true,
            tracks: {
                where: { deletedAt: null },
                orderBy: { id: 'asc' },
                include: { artists: true },
            },
        },
    })

    if (req.file && existing.imageUrl && existing.imageUrl !== imageUrl) {
        await deleteUploadedFileByUrl(existing.imageUrl)
    }

    res.json({ album: serializeAlbum(album) })
}

export async function remove(req, res) {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) {
        throw new AppError('ID inválido', 400)
    }

    const album = await prisma.album.findUnique({
        where: { id },
        include: { tracks: true },
    })
    if (!album) {
        throw new AppError('Álbum não encontrado', 404)
    }

    await deleteUploadedFileByUrl(album.imageUrl)
    await Promise.all(
        album.tracks.flatMap((track) => [
            deleteUploadedFileByUrl(track.audioUrl),
            deleteUploadedFileByUrl(track.imageUrl),
        ])
    )

    await prisma.track.updateMany({
        where: { albumId: id, deletedAt: null },
        data: {
            deletedAt: new Date(),
            audioUrl: null,
            imageUrl: null,
        },
    })

    await prisma.album.delete({ where: { id } })
    res.status(204).send()
}
