import { z } from 'zod'
import { parseIdList } from '../utils/parseIds.js'

export const createTrackSchema = z.object({
    name: z.string().trim().min(1, 'Nome da faixa é obrigatório'),
    duration: z.coerce.number().int().min(0).optional(),
    albumId: z.coerce.number().int().positive().optional(),
    audioUrl: z.string().trim().optional(),
    imageUrl: z.string().trim().optional(),
    accentColor: z.string().trim().max(20).optional(),
    isPublic: z.preprocess((val) => {
        if (val === 'true') return true
        if (val === 'false') return false
        return val
    }, z.boolean().optional()),
    artistIds: z.preprocess(parseIdList, z.array(z.number().int().positive()).optional()),
})

export const updateTrackSchema = createTrackSchema.partial()
