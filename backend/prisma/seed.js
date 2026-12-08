import bcrypt from 'bcrypt'
import { faker } from '@faker-js/faker'
import prisma from '../src/config/prisma.js'

async function main() {
    const passwordHash = await bcrypt.hash('123456', 10)

    const testUser = await prisma.user.upsert({
        where: { email: 'teste@jwl.com' },
        update: {},
        create: {
            name: 'YZ Teste',
            email: 'teste@jwl.com',
            passwordHash,
            bio: faker.lorem.sentence(),
            region: 'Brasil',
        },
    })

    const existingFavorites = await prisma.playlist.findFirst({
        where: { userId: testUser.id, isFavorites: true },
    })
    if (!existingFavorites) {
        await prisma.playlist.create({
            data: {
                name: 'Meus Favoritos',
                description: 'Suas músicas curtidas',
                isPublic: false,
                isFavorites: true,
                userId: testUser.id,
            },
        })
    }

    const createdTracks = []

    for (let i = 0; i < 3; i++) {
        const artist = await prisma.artist.create({
            data: {
                name: faker.person.fullName(),
                bio: faker.lorem.sentence(),
                accentColor: faker.color.rgb(),
            },
        })

        const album = await prisma.album.create({
            data: {
                name: faker.music.album(),
                accentColor: faker.color.rgb(),
                artists: { connect: { id: artist.id } },
            },
        })

        for (let j = 0; j < 6; j++) {
            const track = await prisma.track.create({
                data: {
                    name: faker.music.songName(),
                    duration: faker.number.int({ min: 120, max: 300 }),
                    artists: { connect: { id: artist.id } },
                    albumId: album.id,
                    uploadedById: testUser.id,
                },
            })
            createdTracks.push(track)
        }
    }

    const playlist = await prisma.playlist.create({
        data: {
            name: 'Favoritas do Seed',
            description: faker.lorem.sentence(),
            userId: testUser.id,
        },
    })

    for (const track of createdTracks.slice(0, 5)) {
        await prisma.playlistTrack.create({
            data: {
                playlistId: playlist.id,
                trackId: track.id,
                createdById: testUser.id,
            },
        })
    }

    console.log('Seed executado com sucesso!')
}

main()
    .catch((err) => {
        console.error('Erro no seed:', err)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
