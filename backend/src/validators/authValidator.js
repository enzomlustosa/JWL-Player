import { z } from 'zod'

export const registerSchema = z.object({
    name: z.string().trim().min(2, 'Nome deve ter pelo menos 2 caracteres'),
    email: z.string().trim().email('E-mail inválido'),
    password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
    bio: z.string().trim().max(300).optional(),
    region: z.string().trim().max(60).optional(),
})

export const loginSchema = z.object({
    email: z.string().trim().email('E-mail inválido'),
    password: z.string().min(1, 'Senha é obrigatória'),
})

export const updateProfileSchema = z.object({
    name: z.string().trim().min(2, 'Nome deve ter pelo menos 2 caracteres').optional(),
    bio: z.string().trim().max(300).optional(),
    region: z.string().trim().max(60).optional(),
    accentColor: z.string().trim().max(20).optional(),
})
