import React from 'react'
import { toast } from 'sonner'
import ELSD from '../scripts/ELSD'
import spinningIconFrames from '../scripts/spinningIconFrames'
import { apiRequest } from '../services/api'

function normalizeTrack(track, fallbackCover = '', fallbackColor = '#5C0225') {
    if (!track) return null
    const artistNames = track.artists?.map((a) => a.name).join(', ') || 'Artista desconhecido'
    return {
        ...track,
        file: track.audioUrl || track.file || '',
        image: track.image || track.imageUrl || track.album?.imageUrl || fallbackCover || '',
        artist: artistNames,
        desc: artistNames,
        album_id: track.albumId ?? track.album_id ?? null,
        bgColor: track.accentColor || fallbackColor,
    }
}

function normalizePlaylist(playlist) {
    if (!playlist) return null
    return {
        ...playlist,
        isFavorites: Boolean(playlist.isFavorites),
        tracks: (playlist.tracks || []).map((track) => normalizeTrack(track, playlist.imageUrl || '')),
    }
}

async function fetchLibraryPayload() {
    const [tracksRes, albumsRes, artistsRes, playlistsRes, meRes] = await Promise.all([
        apiRequest('/tracks?limit=300'),
        apiRequest('/albums?limit=100'),
        apiRequest('/artists?limit=100'),
        apiRequest('/playlists?limit=100'),
        apiRequest('/auth/me').catch(() => null),
    ])

    const songs = (tracksRes?.tracks || []).map((track) => normalizeTrack(track))

    const albums = (albumsRes?.albums || []).map((album) => {
        const albumColor = album.accentColor || '#5C0225'
        const albumCover = album.imageUrl || ''
        return {
            ...album,
            image: albumCover,
            desc: album.artists?.map((a) => a.name).join(', ') || 'Álbum',
            bgColor: albumColor,
            tracks: (album.tracks || []).map((track) => normalizeTrack(track, albumCover, albumColor)),
        }
    })

    const playlists = (playlistsRes?.playlists || []).map((playlist) => normalizePlaylist(playlist))

    return {
        songs,
        albums,
        artists: artistsRes?.artists || [],
        playlists,
        currentUser: meRes?.user || null,
    }
}

const usePlayer = () => {
    const audioRef = React.useRef(null)
    const [currentUser, setCurrentUser] = React.useState(null)
    const [songs, setSongs] = React.useState([])
    const [queue, setQueue] = React.useState([])
    const [albums, setAlbums] = React.useState([])
    const [artists, setArtists] = React.useState([])
    const [playlists, setPlaylists] = React.useState([])
    const [likedTrackIds, setLikedTrackIds] = React.useState([])
    const likedTrackIdsRef = React.useRef([])

    React.useEffect(() => {
        likedTrackIdsRef.current = likedTrackIds
    }, [likedTrackIds])
    const [libraryTrackIds, setLibraryTrackIds] = React.useState(() => {
        const saved = ELSD.read('libraryTrackIds', [])
        return Array.isArray(saved) ? saved : []
    })
    const [loadingLibrary, setLoadingLibrary] = React.useState(() => Boolean(localStorage.getItem('token')))
    const [hasLoadedLibrary, setHasLoadedLibrary] = React.useState(false)
    const [libraryError, setLibraryError] = React.useState('')
    const [isPlaying, setIsPlaying] = React.useState(false)
    const [isFancyOpen, setFancy] = React.useState(false)
    const [inShuffle, setInShuffle] = React.useState(false)
    const [isLooping, setIsLooping] = React.useState(false)
    const [volume, setVolume] = React.useState(() => {
        const saved = Number(ELSD.read('lastVolume', 50))
        return Number.isFinite(saved) ? saved : 50
    })
    const [progress, setProgress] = React.useState(() => {
        const saved = Number(ELSD.read('lastProgress', 0))
        return Number.isFinite(saved) && saved > 0 ? saved : 0
    })
    const [currentSongIndex, setCurrentSongIndex] = React.useState(() => {
        const saved = Number(ELSD.read('lastSongIndex', 0))
        return Number.isFinite(saved) && saved >= 0 ? saved : 0
    })
    const [currentSongData, setCurrentSongData] = React.useState(null)
    const [audioMeta, setAudioMeta] = React.useState({ file: '', duration: 0 })

    const pendingSeekTimeRef = React.useRef(null)
    const hasRestoredRef = React.useRef(false)
    const currentSongDataRef = React.useRef(null)

    React.useEffect(() => {
        currentSongDataRef.current = currentSongData
    }, [currentSongData])

    const audioDuration = audioMeta.file === currentSongData?.file ? audioMeta.duration : 0

    const restoreLastTrackIfNeeded = React.useCallback((loadedSongs) => {
        if (hasRestoredRef.current) return
        const playableSongs = (loadedSongs || []).filter((s) => s && s.file)
        if (playableSongs.length === 0) return

        hasRestoredRef.current = true

        const savedSongId = ELSD.read('lastSongId', null)
        const savedQueueIds = ELSD.read('lastQueueIds', [])
        const rawIndex = Number(ELSD.read('lastSongIndex', 0))
        const savedIndex = Number.isFinite(rawIndex) ? rawIndex : 0
        const rawProgress = Number(ELSD.read('lastProgress', 0))
        const savedProgress = Number.isFinite(rawProgress) && rawProgress > 0 ? rawProgress : 0

        let targetQueue = playableSongs
        if (Array.isArray(savedQueueIds) && savedQueueIds.length > 0) {
            const songMap = new Map(playableSongs.map((s) => [s.id, s]))
            const reconstructed = savedQueueIds.map((id) => songMap.get(id)).filter(Boolean)
            if (reconstructed.length > 0) {
                targetQueue = reconstructed
            }
        }

        let restoredIndex = -1
        let matchedSavedSong = false

        if (savedSongId !== null && savedSongId !== undefined) {
            const idxInQueue = targetQueue.findIndex((s) => s.id === savedSongId)
            if (idxInQueue !== -1) {
                restoredIndex = idxInQueue
                matchedSavedSong = true
            } else {
                const idxInSongs = playableSongs.findIndex((s) => s.id === savedSongId)
                if (idxInSongs !== -1) {
                    targetQueue = playableSongs
                    restoredIndex = idxInSongs
                    matchedSavedSong = true
                }
            }
        }

        if (!matchedSavedSong) {
            if (savedIndex >= 0 && savedIndex < targetQueue.length) {
                restoredIndex = savedIndex
                matchedSavedSong = true
            } else {
                restoredIndex = 0
                matchedSavedSong = false
            }
        }

        const restoredSong = targetQueue[restoredIndex] || playableSongs[0]
        let initialProgress = 0
        if (matchedSavedSong && savedProgress > 0) {
            const trackDur = Number(restoredSong?.duration)
            if (Number.isFinite(trackDur) && trackDur > 0) {
                initialProgress = Math.min(savedProgress, Math.max(0, trackDur - 0.5))
            } else {
                initialProgress = savedProgress
            }
        }

        setQueue(targetQueue)
        setCurrentSongIndex(restoredIndex)
        setCurrentSongData(restoredSong)
        setProgress(initialProgress)
        pendingSeekTimeRef.current = initialProgress > 0 ? initialProgress : null
    }, [])

    const applyLibraryPayload = React.useCallback((payload) => {
        setHasLoadedLibrary(true)
        setCurrentUser(payload.currentUser)
        setSongs(payload.songs)
        setAlbums(payload.albums)
        setArtists(payload.artists)
        setPlaylists(payload.playlists)

        const fav = (payload.playlists || []).find((p) => p.isFavorites)
        setLikedTrackIds(fav ? (fav.tracks || []).map((t) => t.id) : [])

        if (!hasRestoredRef.current) {
            restoreLastTrackIfNeeded(payload.songs)
        } else {
            const songMap = new Map((payload.songs || []).map((s) => [s.id, s]))
            setQueue((prevQueue) => prevQueue.map((item) => songMap.get(item.id) || item))
            setCurrentSongData((prev) => {
                if (!prev) return null
                const stillExists = songMap.get(prev.id)
                if (!stillExists) {
                    setIsPlaying(false)
                    setProgress(0)
                    pendingSeekTimeRef.current = null
                    return null
                }
                return stillExists
            })
        }
    }, [restoreLastTrackIfNeeded])

    const refreshLibrary = React.useCallback(async () => {
        if (!localStorage.getItem('token')) {
            setLoadingLibrary(false)
            return
        }
        setLoadingLibrary(true)
        setLibraryError('')
        try {
            const payload = await fetchLibraryPayload()
            applyLibraryPayload(payload)
        } catch (err) {
            setLibraryError(err.message || 'Não foi possível conectar ao servidor.')
        } finally {
            setLoadingLibrary(false)
        }
    }, [applyLibraryPayload])

    React.useEffect(() => {
        if (!localStorage.getItem('token')) {
            return
        }

        let active = true
        fetchLibraryPayload()
            .then((payload) => {
                if (!active) return
                applyLibraryPayload(payload)
            })
            .catch((err) => {
                if (active) setLibraryError(err.message || 'Não foi possível conectar ao servidor.')
            })
            .finally(() => {
                if (active) setLoadingLibrary(false)
            })

        return () => {
            active = false
        }
    }, [applyLibraryPayload])

    React.useEffect(() => {
        ELSD.write('lastVolume', volume, false)
        const audio = audioRef.current
        if (!audio) return
        audio.volume = volume / 100
    }, [volume])

    // Spinning Icon
    React.useEffect(() => {

        let i = 0
        let timeout
        const favicon = document.querySelector("link[rel='icon']")
        if (!favicon) return
        if (!isPlaying) {
            favicon.href = spinningIconFrames[i]
            return
        }

        function contar() {
            favicon.href = spinningIconFrames[i]
            i++
            if (i >= spinningIconFrames.length) {
                i = 0
            }
            timeout = setTimeout(contar, 70)
        }

        contar()
        return () => {
            clearTimeout(timeout)
        }

    }, [isPlaying])

    const lastAudioSrcRef = React.useRef('')

    React.useEffect(() => {
        const audio = audioRef.current
        const file = currentSongData?.file
        if (!audio || !file) return

        const applyPendingSeek = () => {
            if (pendingSeekTimeRef.current === null || audio.readyState < 1) return
            let target = pendingSeekTimeRef.current
            if (Number.isFinite(audio.duration) && audio.duration > 0) {
                target = Math.min(target, Math.max(0, audio.duration - 0.5))
            }
            audio.currentTime = target
            pendingSeekTimeRef.current = null
            setProgress(target)
        }

        const handleLoadedMetadata = () => {
            if (Number.isFinite(audio.duration) && audio.duration > 0) {
                setAudioMeta({ file, duration: Math.floor(audio.duration) })
            }
            applyPendingSeek()
        }

        const handleDurationChange = () => {
            if (Number.isFinite(audio.duration) && audio.duration > 0) {
                setAudioMeta({ file, duration: Math.floor(audio.duration) })
            }
            applyPendingSeek()
        }

        const handleCanPlay = () => {
            applyPendingSeek()
        }

        const handleTimeUpdate = () => {
            if (pendingSeekTimeRef.current !== null) return
            setProgress(audio.currentTime)
            ELSD.write('lastProgress', audio.currentTime, false)
        }

        const handlePause = () => {
            if (currentSongDataRef.current?.file && pendingSeekTimeRef.current === null) {
                ELSD.write('lastProgress', audio.currentTime, false)
            }
        }

        const handleBeforeUnload = () => {
            if (currentSongDataRef.current?.file && pendingSeekTimeRef.current === null) {
                ELSD.write('lastProgress', audio.currentTime, false)
            }
        }

        if (audio.readyState >= 1 && pendingSeekTimeRef.current !== null) {
            let target = pendingSeekTimeRef.current
            if (Number.isFinite(audio.duration) && audio.duration > 0) {
                target = Math.min(target, Math.max(0, audio.duration - 0.5))
            }
            audio.currentTime = target
            pendingSeekTimeRef.current = null
        }

        audio.addEventListener('loadedmetadata', handleLoadedMetadata)
        audio.addEventListener('durationchange', handleDurationChange)
        audio.addEventListener('canplay', handleCanPlay)
        audio.addEventListener('timeupdate', handleTimeUpdate)
        audio.addEventListener('pause', handlePause)
        window.addEventListener('beforeunload', handleBeforeUnload)

        return () => {
            audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
            audio.removeEventListener('durationchange', handleDurationChange)
            audio.removeEventListener('canplay', handleCanPlay)
            audio.removeEventListener('timeupdate', handleTimeUpdate)
            audio.removeEventListener('pause', handlePause)
            window.removeEventListener('beforeunload', handleBeforeUnload)
        }
    }, [currentSongData?.file])

    React.useEffect(() => {
        const audio = audioRef.current
        const file = currentSongData?.file
        if (!audio || !file) return

        if (lastAudioSrcRef.current !== file) {
            lastAudioSrcRef.current = file
            audio.load()
        }

        if (isPlaying) {
            if (pendingSeekTimeRef.current !== null && audio.readyState >= 1) {
                let target = pendingSeekTimeRef.current
                if (Number.isFinite(audio.duration) && audio.duration > 0) {
                    target = Math.min(target, Math.max(0, audio.duration - 0.5))
                }
                audio.currentTime = target
                pendingSeekTimeRef.current = null
            }
            if (audio._jwlWebAudio?.audioContext?.state === 'suspended') {
                audio._jwlWebAudio.audioContext.resume().catch(() => { })
            }
            audio.play().catch((err) => {
                console.error('Erro ao reproduzir áudio:', err)
                setIsPlaying(false)
                toast.error('Não foi possível reproduzir o arquivo de áudio.')
            })
        } else {
            audio.pause()
        }
    }, [isPlaying, currentSongData?.file])

    const activeQueue = React.useMemo(
        () => (queue.length > 0 ? queue : songs),
        [queue, songs]
    )

    const favoritesPlaylist = React.useMemo(
        () => playlists.find((p) => p.isFavorites) || null,
        [playlists]
    )

    const toggleLikeTrack = React.useCallback(async (trackId) => {
        if (!trackId) return
        const wasLiked = likedTrackIdsRef.current.includes(trackId)
        setLikedTrackIds((prev) => (
            wasLiked ? prev.filter((id) => id !== trackId) : (prev.includes(trackId) ? prev : [...prev, trackId])
        ))

        try {
            const data = await apiRequest('/playlists/favorites/toggle', {
                method: 'POST',
                body: { trackId },
            })
            if (data?.playlist) {
                const normalizedFav = normalizePlaylist(data.playlist)
                setPlaylists((prev) => {
                    const exists = prev.some((p) => p.id === normalizedFav.id || p.isFavorites)
                    if (exists) {
                        return prev.map((p) => (p.id === normalizedFav.id || p.isFavorites ? normalizedFav : p))
                    }
                    return [normalizedFav, ...prev]
                })
                setLikedTrackIds((normalizedFav.tracks || []).map((t) => t.id))
            }
            toast.success(data?.liked ? 'Adicionada aos Meus Favoritos!' : 'Removida dos Meus Favoritos')
        } catch (err) {
            setLikedTrackIds((prev) => (
                wasLiked
                    ? (prev.includes(trackId) ? prev : [...prev, trackId])
                    : prev.filter((id) => id !== trackId)
            ))
            toast.error(err.message || 'Erro ao atualizar favoritos.')
        }
    }, [])

    const addTrackToLibrary = React.useCallback((trackId) => {
        if (!trackId) return
        setLibraryTrackIds((prev) => {
            if (prev.includes(trackId)) return prev
            const next = [trackId, ...prev]
            ELSD.write('libraryTrackIds', next)
            return next
        })
    }, [])

    const toggleLibraryTrack = React.useCallback((trackId) => {
        if (!trackId) return
        setLibraryTrackIds((prev) => {
            const exists = prev.includes(trackId)
            const next = exists ? prev.filter((id) => id !== trackId) : [trackId, ...prev]
            ELSD.write('libraryTrackIds', next)
            toast.success(exists ? 'Removida da sua biblioteca' : 'Adicionada à sua biblioteca!')
            return next
        })
    }, [])

    const seekTo = React.useCallback((seconds) => {
        const safeSeconds = Number.isFinite(seconds) && seconds >= 0 ? seconds : 0
        const audio = audioRef.current
        if (audio) {
            const clamped = Number.isFinite(audio.duration) && audio.duration > 0
                ? Math.min(safeSeconds, Math.max(0, audio.duration - 0.1))
                : safeSeconds
            if (audio.readyState >= 1) {
                pendingSeekTimeRef.current = null
                audio.currentTime = clamped
            } else {
                pendingSeekTimeRef.current = clamped
            }
            setProgress(clamped)
            ELSD.write('lastProgress', clamped, false)
        } else {
            setProgress(safeSeconds)
            ELSD.write('lastProgress', safeSeconds, false)
        }
    }, [])

    const resetPlayer = React.useCallback(() => {
        const audio = audioRef.current
        if (audio) {
            audio.pause()
            audio.removeAttribute('src')
            audio.load()
        }
        lastAudioSrcRef.current = ''
        pendingSeekTimeRef.current = null
        hasRestoredRef.current = false
        setIsPlaying(false)
        setCurrentSongData(null)
        setQueue([])
        setSongs([])
        setAlbums([])
        setArtists([])
        setPlaylists([])
        setLikedTrackIds([])
        setCurrentUser(null)
        setLibraryError('')
        setLoadingLibrary(false)
        setHasLoadedLibrary(false)
        setAudioMeta({ file: '', duration: 0 })
    }, [])

    const playQueue = React.useCallback((trackList = [], startIndex = 0) => {
        const playable = (trackList || [])
            .map((t) => normalizeTrack(t))
            .filter((t) => t && t.file)

        if (playable.length === 0) {
            toast.error('Nenhuma faixa com áudio disponível para reproduzir.')
            return
        }

        const clampedIndex = Math.max(0, Math.min(startIndex, playable.length - 1))
        const targetSong = playable[clampedIndex]

        hasRestoredRef.current = true
        pendingSeekTimeRef.current = null

        setQueue(playable)
        setCurrentSongIndex(clampedIndex)
        setCurrentSongData(targetSong)
        setProgress(0)
        setIsPlaying(true)
        ELSD.write('lastSongId', targetSong.id)
        ELSD.write('lastQueueIds', playable.map((s) => s.id))
        ELSD.write('lastSongIndex', clampedIndex)
        ELSD.write('lastProgress', 0, false)

        if (audioRef.current && lastAudioSrcRef.current === targetSong.file) {
            audioRef.current.currentTime = 0
            audioRef.current.play().catch(() => { })
        }
    }, [])

    const playPlaylist = React.useCallback((playlist, startIndex = 0) => {
        const tracks = playlist?.tracks || []
        if (tracks.length === 0) {
            toast.error('Esta playlist ainda está vazia.')
            return
        }
        playQueue(tracks, startIndex)
    }, [playQueue])

    const playAlbum = React.useCallback((album, startIndex = 0) => {
        const tracks = album?.tracks || []
        if (tracks.length === 0) {
            toast.error('Este álbum não possui faixas ainda.')
            return
        }
        playQueue(tracks, startIndex)
    }, [playQueue])

    const playTrackById = React.useCallback((trackId) => {
        const standaloneOrAll = songs.filter((s) => s.file)
        const idx = standaloneOrAll.findIndex((s) => s.id === trackId)
        if (idx === -1) {
            toast.error('Esta faixa não possui arquivo de áudio enviado ainda.')
            return
        }
        playQueue(standaloneOrAll, idx)
    }, [songs, playQueue])

    const changeSong = React.useCallback((nextIndex) => {
        if (nextIndex < 0) {
            return
        }
        const targetSong = activeQueue[nextIndex]
        if (!targetSong) {
            setIsPlaying(false)
            setProgress(0)
            return
        }
        if (!targetSong.file) {
            toast.error('Esta faixa não possui arquivo de áudio enviado ainda.')
            return
        }

        hasRestoredRef.current = true
        pendingSeekTimeRef.current = null

        setCurrentSongIndex(nextIndex)
        setCurrentSongData(targetSong)

        setProgress(0)
        setIsPlaying(true)
        ELSD.write('lastSongId', targetSong.id)
        ELSD.write('lastSongIndex', nextIndex)
        ELSD.write('lastProgress', 0, false)

        if (audioRef.current && lastAudioSrcRef.current === targetSong.file) {
            audioRef.current.currentTime = 0
            audioRef.current.play().catch(() => { })
        }
    }, [activeQueue])

    React.useEffect(() => {
        const audio = audioRef.current
        if (!audio) return

        const handleEnded = () => {
            if (activeQueue.length === 0) return

            if (isLooping || (inShuffle && activeQueue.length === 1)) {
                audio.currentTime = 0
                setProgress(0)
                ELSD.write('lastProgress', 0, false)
                audio.play().catch((error) => {
                    setIsPlaying(false)
                    console.error('Could not replay the current song.', error)
                })
                return
            }

            if (inShuffle) {
                const randomIndex = Math.floor(Math.random() * (activeQueue.length - 1))
                changeSong(randomIndex >= currentSongIndex ? randomIndex + 1 : randomIndex)
                return
            }

            changeSong(currentSongIndex + 1)
        }

        audio.addEventListener('ended', handleEnded)
        return () => audio.removeEventListener('ended', handleEnded)
    }, [changeSong, currentSongIndex, inShuffle, isLooping, activeQueue.length])

    return {
        currentUser,
        songs, setSongs,
        queue: activeQueue,
        albums, setAlbums,
        artists, setArtists,
        playlists, setPlaylists,
        favoritesPlaylist,
        likedTrackIds, toggleLikeTrack,
        libraryTrackIds, toggleLibraryTrack, addTrackToLibrary,
        playQueue, playPlaylist, playAlbum, playTrackById,
        loadingLibrary, hasLoadedLibrary, libraryError, refreshLibrary,
        isPlaying, setIsPlaying,
        isFancyOpen, setFancy,
        inShuffle, setInShuffle,
        isLooping, setIsLooping,
        volume, setVolume,
        progress, setProgress,
        audioDuration,
        seekTo,
        resetPlayer,
        currentSongIndex, setCurrentSongIndex,
        currentSongData, setCurrentSongData,

        audioRef,
        changeSong,
    }
}

export default usePlayer
