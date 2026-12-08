import { z } from 'zod'
import { parseIdList } from '../utils/parseIds.js'

export const createArtistSchema = z.object({
    name: z.string().trim().min(1, 'Nome do artista é obrigatório'),
    bio: z.string().trim().optional(),
    accentColor: z.string().trim().max(20).optional(),
    imageUrl: z.string().trim().optional(),
    albumIds: z.preprocess(parseIdList, z.array(z.number().int().positive()).optional()),
    tracksIds: z.preprocess(parseIdList, z.array(z.number().int().positive()).optional()),
})

export const updateArtistSchema = createArtistSchema.partial()