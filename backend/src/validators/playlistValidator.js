import { z } from 'zod'

export const createPlaylistSchema = z.object({
    name: z.string().trim().min(1, 'Nome da playlist é obrigatório'),
    description: z.string().trim().max(500).optional(),
    isPublic: z.preprocess((val) => {
        if (val === 'true') return true
        if (val === 'false') return false
        return val
    }, z.boolean().optional()),
    imageUrl: z.string().trim().optional(),
})

export const updatePlaylistSchema = createPlaylistSchema.partial()

export const addTrackToPlaylistSchema = z.object({
    trackId: z.coerce.number().int().positive('trackId inválido'),
})
