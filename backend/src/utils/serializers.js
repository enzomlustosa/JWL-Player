export function formatDuration(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00'

    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function serializeUser(user) {
    if (!user) return null

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        region: user.region,
        accentColor: user.accentColor,
        createdAt: user.createdAt,
    }
}

export function serializeCreator(user) {
    if (!user) return null

    return {
        id: user.id,
        name: user.name,
        bio: user.bio,
        region: user.region,
    }
}

export function serializeArtist(artist) {
    if (!artist) return null

    return {
        id: artist.id,
        name: artist.name,
        bio: artist.bio,
        accentColor: artist.accentColor,
        imageUrl: artist.imageUrl,
        createdAt: artist.createdAt,
    }
}

export function serializeTrack(track) {
    if (!track) return null

    return {
        id: track.id,
        name: track.name,
        duration: track.duration ?? 0,
        durationFormatted: formatDuration(track.duration ?? 0),
        audioUrl: track.audioUrl,
        imageUrl: track.imageUrl,
        accentColor: track.accentColor,
        isPublic: Boolean(track.isPublic),
        albumId: track.albumId,
        uploadedById: track.uploadedById ?? null,
        uploadedBy: track.uploadedBy ? serializeCreator(track.uploadedBy) : undefined,
        createdAt: track.createdAt,
        artists: track.artists ? track.artists.map(serializeArtist) : undefined,
        album: track.album ? {
            id: track.album.id,
            name: track.album.name,
            imageUrl: track.album.imageUrl,
        } : undefined,
    }
}

export function serializeAlbum(album) {
    if (!album) return null

    return {
        id: album.id,
        name: album.name,
        imageUrl: album.imageUrl,
        accentColor: album.accentColor,
        isPublic: Boolean(album.isPublic),
        uploadedById: album.uploadedById ?? album.tracks?.[0]?.uploadedById ?? null,
        uploadedBy: album.uploadedBy ? serializeCreator(album.uploadedBy) : undefined,
        createdAt: album.createdAt,
        artists: album.artists ? album.artists.map(serializeArtist) : undefined,
        tracks: album.tracks ? album.tracks.map(serializeTrack) : undefined,
    }
}

export function serializePlaylist(playlist) {
    if (!playlist) return null

    return {
        id: playlist.id,
        name: playlist.name,
        description: playlist.description,
        isPublic: playlist.isPublic,
        isFavorites: Boolean(playlist.isFavorites),
        imageUrl: playlist.imageUrl,
        userId: playlist.userId,
        createdAt: playlist.createdAt,
        user: playlist.user ? serializeCreator(playlist.user) : undefined,
        tracks: playlist.playlistTracks
            ? playlist.playlistTracks.map((pt) => serializeTrack(pt.track))
            : undefined,
    }
}
