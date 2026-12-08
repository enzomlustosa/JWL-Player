import React from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight,
    AudioLines,
    Check,
    ImagePlus,
    Maximize2,
    Music2,
    Pause,
    Pencil,
    Play,
    Upload,
    Volume2,
} from 'lucide-react'
import { landingAssets } from './assets'
import { images } from '../../assets/js/assets'
import { FancyVisualizer } from '../Player'
import { PlayerContext } from '../Contexts/Player/PlayerContext'
import './Landing.css'

function getAverageColor(imageSrc) {
    return new Promise((resolve) => {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.onload = () => {
            try {
                const canvas = document.createElement('canvas')
                const ctx = canvas.getContext('2d')
                const size = 32
                canvas.width = size
                canvas.height = size
                ctx.drawImage(img, 0, 0, size, size)

                const { data } = ctx.getImageData(0, 0, size, size)
                let r = 0
                let g = 0
                let b = 0
                let count = 0

                for (let i = 0; i < data.length; i += 4) {
                    if (data[i + 3] === 0) continue
                    r += data[i]
                    g += data[i + 1]
                    b += data[i + 2]
                    count++
                }

                if (count === 0) {
                    resolve('#FF0666')
                    return
                }

                const toHex = (value) => Math.round(value / count).toString(16).padStart(2, '0')
                resolve(`#${toHex(r)}${toHex(g)}${toHex(b)}`)
            } catch {
                resolve('#FF0666')
            }
        }
        img.onerror = () => resolve('#FF0666')
        img.src = imageSrc
    })
}

function Landing() {
    const [audioFile, setAudioFile] = React.useState(null)
    const [coverFile, setCoverFile] = React.useState(null)
    const [audioUrl, setAudioUrl] = React.useState('')
    const [coverUrl, setCoverUrl] = React.useState('')
    const [coverAvgColor, setCoverAvgColor] = React.useState('#FF0666')
    const [isPlaying, setIsPlaying] = React.useState(false)
    const [isFancyOpen, setFancy] = React.useState(false)
    const [volume, setVolume] = React.useState(0.7)
    const [playbackError, setPlaybackError] = React.useState('')
    const [progress, setProgress] = React.useState(0)
    const [progressPct, setProgressPct] = React.useState(0)

    const [trackName, setTrackName] = React.useState('')
    const [editingTrackName, setEditingTrackName] = React.useState(false)
    const [artistName, setArtistName] = React.useState('Artista')
    const [editingArtistName, setEditingArtistName] = React.useState(false)

    const [LoggedIn, setLoggedIn] = React.useState(() => Boolean(localStorage.getItem('token')))

    React.useEffect(() => {
        const syncAuth = () => setLoggedIn(Boolean(localStorage.getItem('token')))
        window.addEventListener('storage', syncAuth)
        return () => window.removeEventListener('storage', syncAuth)
    }, [])

    const audioRef = React.useRef(null)
    const audioUrlRef = React.useRef('')
    const coverUrlRef = React.useRef('')

    React.useEffect(() => {
        const audio = audioRef.current
        if (audio) audio.volume = volume
    }, [audioUrl, volume])

    React.useEffect(() => {
        let active = true
        const src = coverUrl || images.placeholder

        getAverageColor(src).then((hex) => {
            if (active) setCoverAvgColor(hex)
        })

        return () => {
            active = false
        }
    }, [coverUrl])

    React.useEffect(() => {
        const audio = audioRef.current
        return () => {
            if (audio) audio.pause()
            if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current)
            if (coverUrlRef.current) URL.revokeObjectURL(coverUrlRef.current)
        }
    }, [])

    const togglePlayback = async () => {
        const audio = audioRef.current
        if (!audio || !audioUrl) return

        setPlaybackError('')

        if (audio.paused) {
            try {
                await audio.play()
            } catch (error) {
                console.error('Não foi possível reproduzir o arquivo de áudio.', error)
                setPlaybackError('Não foi possível reproduzir este arquivo de áudio.')
            }
        } else {
            audio.pause()
        }
    }

    const handleAudioChange = (event) => {
        const file = event.target.files?.[0]
        if (!file) return
        event.target.value = ''
        setPlaybackError('')
        setIsPlaying(false)
        setProgress(0)
        setProgressPct(0)
        if (audioRef.current) {
            audioRef.current.pause()
            audioRef.current.removeAttribute('src')
            audioRef.current.load()
        }
        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current)
        const nextUrl = URL.createObjectURL(file)
        audioUrlRef.current = nextUrl
        setAudioUrl(nextUrl)
        setAudioFile(file)
        setTrackName(file.name.replace(/\.[^/.]+$/, ''))
    }

    const handleCoverChange = (event) => {
        const file = event.target.files?.[0]
        if (!file) return
        event.target.value = ''
        const previousUrl = coverUrlRef.current
        const nextUrl = URL.createObjectURL(file)
        coverUrlRef.current = nextUrl
        setCoverUrl(nextUrl)
        setCoverFile(file)
        if (previousUrl) requestAnimationFrame(() => URL.revokeObjectURL(previousUrl))
    }

    const handleVolumeChange = (event) => {
        const nextVolume = Number(event.target.value)
        setVolume(nextVolume)
        if (audioRef.current) audioRef.current.volume = nextVolume
    }

    const handleTimeUpdate = () => {
        const audio = audioRef.current
        if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return
        setProgress(audio.currentTime)
        setProgressPct((audio.currentTime / audio.duration) * 100)
    }

    const previewPlayer = {
        isPlaying,
        setIsPlaying,
        isFancyOpen,
        setFancy,
        progress,
        setProgress,
        currentSongIndex: 0,
        currentSongData: {
            name: trackName.trim() || 'Adicione sua primeira faixa',
            artist: artistName.trim() || 'Artista',
            image: coverUrl || images.placeholder,
            bgColor: coverAvgColor,
        },
        audioRef,
        changeSong: () => { },
    }

    return (
        <div className="barlow relative min-h-screen overflow-hidden text-white">
            <PlayerContext.Provider value={previewPlayer}>
                <FancyVisualizer />
            </PlayerContext.Provider>

            <div className="fixed -z-1">
                <span className="flex h-screen w-screen bg-p_0 z-20 mix-blend-multiply"></span>
                <video
                    src={landingAssets.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-hidden="true"
                    className="jwl-landing-video pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover"
                />
            </div>
            <div className="jwl-landing-shade pointer-events-none fixed inset-0" aria-hidden="true" />

            <header className="absolute inset-x-0 top-0 z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-10">
                <Link to="/" aria-label="Início do JWL">
                    <img
                        src={images.logoJWL}
                        alt="JWL"
                        draggable="false"
                        className="h-8 w-auto object-contain select-none sm:h-9"
                    />
                </Link>
<div>

                {LoggedIn ? (
                    <Link
                        to="/app"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white"
                    >
                        Abrir player
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                ) : (
                    <div className="flex gap-4">
                        <Link
                            to="/login"
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white"
                        >
                            Entrar
                        </Link>
                        <Link
                            to="/register"
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white"
                        >
                            Criar conta
                        </Link>
                    </div>
                )}
                </div>
            </header>

            <main className="relative z-1 flex min-h-screen items-center justify-center px-5 pb-10 pt-28 sm:px-8">
                <section className="jwl-landing-content flex w-full max-w-2xl flex-col items-center text-center">
                    <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-white/65 sm:text-sm">
                        JWL Player
                    </p>
                    <h1 className="max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                        Suas faixas,
                        <span className="block text-p_0">todas em um só lugar.</span>
                    </h1>
                    <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
                        Uma biblioteca pessoal para os áudios que você já tem. Adicione uma
                        faixa, escolha a capa e deixe o player com a sua cara.
                    </p>

                    <div className="jwl-upload-card mt-9 w-full max-w-lg rounded-3xl border border-white/15 bg-[#111113]/80 p-4 text-left backdrop-blur-xl sm:p-5">
                        <audio
                            ref={audioRef}
                            src={audioUrl || undefined}
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            onTimeUpdate={handleTimeUpdate}
                            onEnded={() => {
                                setIsPlaying(false)
                                setProgressPct(100)
                            }}
                            onError={() => {
                                setIsPlaying(false)
                                setPlaybackError('Não foi possível carregar este arquivo de áudio.')
                            }}
                        />

                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={() => setFancy(true)}
                                title="Abrir visualizador"
                                aria-label="Abrir visualizador"
                                className="group relative h-20 w-20 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:h-24 sm:w-24"
                            >
                                {coverUrl ? (
                                    <img
                                        src={coverUrl}
                                        alt="Capa selecionada"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-white/35">
                                        <Music2 className="h-8 w-8" />
                                    </div>
                                )}
                                <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white opacity-0 transition-opacity group-hover:opacity-100">
                                    <Maximize2 className="h-6 w-6" />
                                </span>
                            </button>

                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                                    Sua biblioteca
                                </p>

                                <div className="mt-1 flex items-center gap-2">
                                    {editingTrackName ? (
                                        <>
                                            <input
                                                type="text"
                                                value={trackName}
                                                onChange={(e) => setTrackName(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') setEditingTrackName(false)
                                                }}
                                                placeholder="Nome da faixa"
                                                autoFocus
                                                className="min-w-0 flex-1 rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-base font-bold text-white focus:border-p_0 focus:outline-none sm:text-lg"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setEditingTrackName(false)}
                                                aria-label="Confirmar nome da faixa"
                                                className="shrink-0 cursor-pointer rounded-md p-1 text-p_0 transition-colors hover:bg-white/10"
                                            >
                                                <Check className="h-4 w-4" />
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <p className="min-w-0 flex-1 truncate text-base font-bold text-white sm:text-lg">
                                                {trackName.trim() || 'Adicione sua primeira faixa'}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => setEditingTrackName(true)}
                                                aria-label="Editar nome da faixa"
                                                className="shrink-0 cursor-pointer rounded-md p-1 text-white/50 transition-colors hover:bg-white/10 hover:text-white"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>
                                        </>
                                    )}
                                </div>

                                <div className="mt-1 flex items-center gap-2">
                                    {editingArtistName ? (
                                        <>
                                            <input
                                                type="text"
                                                value={artistName}
                                                onChange={(e) => setArtistName(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') setEditingArtistName(false)
                                                }}
                                                placeholder="Artista"
                                                autoFocus
                                                className="min-w-0 flex-1 rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-sm text-white focus:border-p_0 focus:outline-none"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setEditingArtistName(false)}
                                                aria-label="Confirmar nome do artista"
                                                className="shrink-0 cursor-pointer rounded-md p-1 text-p_0 transition-colors hover:bg-white/10"
                                            >
                                                <Check className="h-3.5 w-3.5" />
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <p className="min-w-0 flex-1 truncate text-sm text-white/45">
                                                {artistName.trim() || 'Artista'}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => setEditingArtistName(true)}
                                                aria-label="Editar nome do artista"
                                                className="shrink-0 cursor-pointer rounded-md p-1 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                                            >
                                                <Pencil className="h-3.5 w-3.5" />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            <label
                                htmlFor="jwl-audio-upload"
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-p_0 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-p_01"
                            >
                                <Upload className="h-4 w-4" />
                                {audioFile ? 'Escolher outra faixa' : 'Escolher áudio'}
                            </label>
                            <label
                                htmlFor="jwl-cover-upload"
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/75 transition-colors hover:border-white/30 hover:text-white"
                            >
                                <ImagePlus className="h-4 w-4" />
                                {coverFile ? 'Trocar capa' : 'Adicionar capa'}
                            </label>
                            <input
                                id="jwl-audio-upload"
                                type="file"
                                accept="audio/*"
                                className="sr-only"
                                onChange={handleAudioChange}
                            />
                            <input
                                id="jwl-cover-upload"
                                type="file"
                                accept="image/*"
                                className="sr-only"
                                onChange={handleCoverChange}
                            />
                        </div>

                        <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4">
                            <button
                                type="button"
                                onClick={togglePlayback}
                                disabled={!audioUrl}
                                aria-label={isPlaying ? 'Pausar prévia' : 'Reproduzir prévia'}
                                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/35"
                            >
                                {isPlaying ? (
                                    <Pause className="h-5 w-5 fill-current" />
                                ) : (
                                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                                )}
                            </button>
                            <div className="min-w-0 flex-1">
                                <div className="mb-1.5 flex items-center justify-between text-xs text-white/45">
                                    <span>{audioFile ? 'Prévia da faixa' : 'Escolha um arquivo de áudio para testar'}</span>
                                    <AudioLines className="h-4 w-4" />
                                </div>
                                <div className="h-1 overflow-hidden rounded-full bg-white/10">
                                    <div
                                        className="h-full rounded-full bg-p_0 transition-[width] duration-150"
                                        style={{ width: `${progressPct}%` }}
                                    />
                                </div>
                            </div>
                            <Volume2 className="h-4 w-4 shrink-0 text-white/50" />
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                value={volume}
                                onChange={handleVolumeChange}
                                aria-label="Volume da prévia"
                                className="jwl-volume-control w-20 cursor-pointer accent-p_0 sm:w-24"
                            />
                        </div>

                        {playbackError && (
                            <p role="alert" className="mt-3 text-sm text-red-300">
                                {playbackError}
                            </p>
                        )}
                        <p className="mt-3 text-center text-xs text-white/35">
                            Apenas prévia local — seus arquivos não são enviados nem salvos.
                        </p>
                    </div>
                </section>
            </main>
        </div >
    )
}

export default Landing
