import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'

function withPublicKeyRetrieval(rawUrl) {
    if (!rawUrl) return rawUrl
    if (rawUrl.includes('allowPublicKeyRetrieval=')) return rawUrl
    const separator = rawUrl.includes('?') ? '&' : '?'
    return `${rawUrl}${separator}allowPublicKeyRetrieval=true`
}

const adapter = new PrismaMariaDb(withPublicKeyRetrieval(process.env.DATABASE_URL))
const prisma = new PrismaClient({ adapter })

export default prisma