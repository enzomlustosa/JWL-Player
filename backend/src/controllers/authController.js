import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import prisma from '../config/prisma.js'
import AppError from '../utils/AppError.js'
import { serializeUser } from '../utils/serializers.js'
import { sendWelcomeEmail } from '../services/mailService.js'
import { ensureFavoritesPlaylist } from './playlistController.js'

function generateToken(userId) {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

export async function register(req, res) {
    const { name, email, password, bio, region } = req.body

    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
        throw new AppError('E-mail já cadastrado', 409)
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
        data: {
            name,
            email,
            passwordHash,
            bio,
            region,
        },
    })

    await ensureFavoritesPlaylist(user.id)

    // Envia sem bloquear o cadastro caso o Mailtrap falhe momentaneamente
    sendWelcomeEmail({ name: user.name, email: user.email }).catch((err) => {
        console.error('Erro ao enviar e-mail de boas-vindas:', err.message)
    })

    const token = generateToken(user.id)

    res.status(201).json({
        user: serializeUser(user),
        token,
    })
}

export async function login(req, res) {
    const { email, password } = req.body

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
        throw new AppError('E-mail ou senha inválidos', 401)
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash)
    if (!validPassword) {
        throw new AppError('E-mail ou senha inválidos', 401)
    }

    const token = generateToken(user.id)

    res.json({
        user: serializeUser(user),
        token,
    })
}

export async function me(req, res) {
    const user = await prisma.user.findUnique({ where: { id: req.userId } })
    if (!user) {
        throw new AppError('Usuário não encontrado', 404)
    }

    res.json({ user: serializeUser(user) })
}

export async function updateProfile(req, res) {
    const { name, bio, region, accentColor } = req.body

    const user = await prisma.user.update({
        where: { id: req.userId },
        data: { name, bio, region, accentColor },
    })

    res.json({ user: serializeUser(user) })
}
