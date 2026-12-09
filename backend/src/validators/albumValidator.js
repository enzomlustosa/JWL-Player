import { z } from 'zod'
import { parseIdList } from '../utils/parseIds.js'

export const createAlbumSchema = z.object({
    name: z.string().trim().min(1, 'Nome do álbum é obrigatório'),
    accentColor: z.string().trim().max(20).optional(),
    imageUrl: z.string().trim().optional(),
    isPublic: z.preprocess((val) => {
        if (val === 'true') return true
        if (val === 'false') return false
        return val
    }, z.boolean().optional()),
    artistIds: z.preprocess(parseIdList, z.array(z.number().int().positive()).optional()),
})

export const updateAlbumSchema = createAlbumSchema.partial()

export const updateAlbumTracksSchema = z.object({
    tracks: z.array(z.object({
        id: z.coerce.number().int().positive(),
        name: z.string().trim().min(1, 'Nome da faixa é obrigatório'),
    })).min(1, 'O álbum precisa ter pelo menos uma faixa'),
})
