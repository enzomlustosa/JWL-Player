import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  AudioLines,
  Disc3,
  Headphones,
  Keyboard,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { landingAssets } from './assets'
import { images } from '../../assets/js/assets'
import { albumsData, songsData } from '../../assets/mock/musicMockedData'
import './Landing.css'

const EQ_DELAYS = ['0ms', '160ms', '320ms', '90ms', '240ms']

function getAccentColor(bgColor) {
  if (!bgColor) return '#FF0666'
  const normalized = bgColor.toLowerCase()
  if (normalized === '#000000' || normalized === '#ffffff') return '#FF0666'
  return bgColor
}

function Landing() {
  const [activeAlbumIndex, setActiveAlbumIndex] = React.useState(0)
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [isMuted, setIsMuted] = React.useState(false)
  const [progressPct, setProgressPct] = React.useState(0)

  const audioRef = React.useRef(null)
  const deckRef = React.useRef(null)
  const shouldPlayNextRef = React.useRef(false)

  const activeAlbum = albumsData[activeAlbumIndex] ?? albumsData[0]
  const activeTrack =
    songsData.find((song) => song.id === activeAlbum.trackList[0]) ?? songsData[0]
  const accentColor = getAccentColor(activeAlbum.bgColor)

  React.useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = isMuted ? 0 : 0.45
  }, [isMuted])

  React.useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    setProgressPct(0)

    if (shouldPlayNextRef.current) {
      shouldPlayNextRef.current = false
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }, [activeTrack.file])

  React.useEffect(() => {
    const audio = audioRef.current
    return () => {
      if (audio) {
        audio.pause()
      }
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }

  const selectAlbum = (index, autoplay = false) => {
    const normalizedIndex = (index + albumsData.length) % albumsData.length
    if (normalizedIndex === activeAlbumIndex) {
      if (autoplay) togglePlay()
      return
    }
    shouldPlayNextRef.current = autoplay || isPlaying
    setActiveAlbumIndex(normalizedIndex)
  }

  const handleTimeUpdate = () => {
    const audio = audioRef.current
    if (!audio || !audio.duration) return
    setProgressPct((audio.currentTime / audio.duration) * 100)
  }

  const handleDeckMove = (event) => {
    const el = deckRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`
  }

  const handleDeckLeave = () => {
    if (deckRef.current) {
      deckRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
    }
  }

  return (
    <div className="barlow relative min-h-screen w-full overflow-x-hidden bg-bg_0 text-white selection:bg-p_0 selection:text-black">
      <audio
        ref={audioRef}
        src={activeTrack.file}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => selectAlbum(activeAlbumIndex + 1, true)}
      />

      {/* Floating Glass Navbar */}
      <header className="fixed top-4 left-1/2 z-50 w-[min(92vw,72rem)] -translate-x-1/2">
        <div className="glass flex items-center justify-between rounded-full px-5 py-2.5 sm:px-6">
          <Link to="/" aria-label="JWL home" className="flex items-center gap-3">
            <img
              src={images.logoJWL}
              alt="JWL"
              draggable="false"
              className="h-7 w-auto object-contain select-none sm:h-8"
            />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-white/70 md:flex">
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <a href="#library" className="transition-colors hover:text-white">
              Library
            </a>
            <Link to="/app" className="transition-colors hover:text-white">
              Web Player
            </Link>
          </nav>

          <div className="flex items-center gap-3 text-sm">
            <Link
              to="/login"
              className="rounded-full px-4 py-2 font-semibold text-white/80 transition-colors hover:text-white"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="rounded-full bg-p_0 px-5 py-2 font-bold text-white shadow-[0_0_24px_rgba(255,6,102,0.45)] transition-all duration-200 hover:scale-105 hover:bg-p_01"
            >
              Sign up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-20 sm:px-10">
          {/* Bounded Ambient Video & Atmospheric Glow */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <video
              src={landingAssets.video}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover opacity-15"
            />
            <div
              className="jwl-hero-grid absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <div
              className="absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full blur-[130px] transition-colors duration-700"
              style={{ backgroundColor: `${accentColor}33` }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-linear-to-b from-bg_0/65 via-bg_0/50 to-bg_0"
              aria-hidden="true"
            />
          </div>

          <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy */}
            <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
              <div className="glass-p_0 mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-white">
                <Sparkles className="h-3.5 w-3.5 text-p_0" />
                <span>Audio-Reactive Vinyl Player</span>
              </div>

              <h1 className="text-5xl font-black uppercase leading-[0.92] tracking-tight sm:text-7xl xl:text-[5.25rem]">
                Turn it up.
                <span className="mt-1 block bg-linear-to-r from-p_0 via-[#ff5998] to-white bg-clip-text text-transparent">
                  Make it yours.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
                JWL is a distraction-free music player built around tactile vinyl
                visuals, beat-reactive lighting, and lossless FLAC playback — right
                in your browser.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <Link
                  to="/app"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-p_0 px-8 py-4 text-base font-bold text-white shadow-[0_0_36px_rgba(255,6,102,0.45)] transition-all duration-200 hover:scale-105 hover:bg-p_01"
                >
                  Open the player
                  <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={togglePlay}
                  className="glass inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-4 text-base font-semibold text-white transition-all duration-200 hover:scale-105 hover:glass-p_0"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-4 w-4 fill-current text-p_0" />
                      Pause preview
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current text-p_0" />
                      Spin a track
                    </>
                  )}
                </button>
              </div>

              {/* Compact Metrics */}
              <div className="mt-11 flex items-center gap-8 border-t border-white/10 pt-6 text-left">
                <div>
                  <p className="text-2xl font-black text-white">{songsData.length}</p>
                  <p className="text-xs uppercase tracking-widest text-white/45">
                    Curated Tracks
                  </p>
                </div>
                <div className="h-8 w-px bg-white/10" aria-hidden="true" />
                <div>
                  <p className="text-2xl font-black text-white">FLAC</p>
                  <p className="text-xs uppercase tracking-widest text-white/45">
                    Lossless Ready
                  </p>
                </div>
                <div className="h-8 w-px bg-white/10" aria-hidden="true" />
                <div>
                  <p className="text-2xl font-black text-p_0">0</p>
                  <p className="text-xs uppercase tracking-widest text-white/45">
                    Ads or Clutter
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive 3D Vinyl Preview Deck */}
            <div className="flex flex-col items-center lg:col-span-6">
              <div
                ref={deckRef}
                onMouseMove={handleDeckMove}
                onMouseLeave={handleDeckLeave}
                className="relative w-full max-w-md transition-transform duration-300 ease-out"
              >
                {/* Dynamic album aura */}
                <div
                  className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-55 blur-3xl transition-colors duration-700"
                  style={{ backgroundColor: `${accentColor}55` }}
                  aria-hidden="true"
                />

                {/* Sleeve + Sliding Vinyl */}
                <div className="relative mx-auto flex items-center justify-center py-4">
                  {/* Spinning Vinyl Record */}
                  <div
                    className={`relative z-0 h-56 w-56 shrink-0 transition-transform duration-500 ease-out sm:h-64 sm:w-64 ${
                      isPlaying ? 'translate-x-14 sm:translate-x-18' : 'translate-x-5 sm:translate-x-7'
                    }`}
                  >
                    <img
                      src={images.vinyl}
                      alt=""
                      draggable="false"
                      style={{ backgroundColor: accentColor }}
                      className={`h-full w-full rounded-full shadow-2xl select-none animate-vinyl ${
                        isPlaying
                          ? '[animation-play-state:running]'
                          : '[animation-play-state:paused]'
                      }`}
                    />
                  </div>

                  {/* Album Sleeve */}
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause track preview' : 'Play track preview'}
                    className="group relative z-10 -ml-44 h-60 w-60 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-bg_02 shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:scale-[1.02] sm:-ml-52 sm:h-68 sm:w-68"
                  >
                    <img
                      src={activeAlbum.image}
                      alt={activeAlbum.name}
                      draggable="false"
                      className="h-full w-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-p_0 text-white shadow-[0_0_28px_rgba(255,6,102,0.65)]">
                        {isPlaying ? (
                          <Pause className="h-7 w-7 fill-current" />
                        ) : (
                          <Play className="ml-0.5 h-7 w-7 fill-current" />
                        )}
                      </span>
                    </div>
                  </button>
                </div>

                {/* Live Mini Glass Player Card */}
                <div className="glass mt-4 rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: accentColor }}
                        />
                        <p className="truncate text-xs font-bold uppercase tracking-widest text-white/55">
                          {isPlaying ? 'Now Spinning' : 'Interactive Preview'}
                        </p>
                      </div>
                      <p className="mt-1 truncate text-lg font-bold text-white">
                        {activeTrack.name}
                      </p>
                      <p className="truncate text-sm text-white/55">
                        {activeTrack.artist} · {activeAlbum.name}
                      </p>
                    </div>

                    {/* Mini Equalizer */}
                    <div className="flex h-7 shrink-0 items-end gap-1" aria-hidden="true">
                      {EQ_DELAYS.map((delay, idx) => (
                        <span
                          key={idx}
                          className={`w-1 rounded-full transition-colors ${
                            isPlaying ? 'jwl-eq-bar h-full bg-p_0' : 'h-2 bg-white/20'
                          }`}
                          style={isPlaying ? { animationDelay: delay } : undefined}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Progress Track */}
                  <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-p_0 transition-[width] duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  {/* Controls */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => selectAlbum(activeAlbumIndex - 1)}
                        aria-label="Previous album"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
                      >
                        <SkipBack className="h-4 w-4 fill-current" />
                      </button>
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-p_0 text-white shadow-[0_0_20px_rgba(255,6,102,0.5)] transition-transform hover:scale-105"
                      >
                        {isPlaying ? (
                          <Pause className="h-4 w-4 fill-current" />
                        ) : (
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => selectAlbum(activeAlbumIndex + 1)}
                        aria-label="Next album"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
                      >
                        <SkipForward className="h-4 w-4 fill-current" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        {albumsData.map((album, index) => (
                          <button
                            key={album.id}
                            type="button"
                            onClick={() => selectAlbum(index)}
                            aria-label={`Select ${album.name}`}
                            className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                              index === activeAlbumIndex
                                ? 'w-5 bg-p_0'
                                : 'w-1.5 bg-white/25 hover:bg-white/50'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsMuted((prev) => !prev)}
                        aria-label={isMuted ? 'Unmute preview' : 'Mute preview'}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {isMuted ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Features Section */}
        <section id="features" className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-p_0">
                Built Different
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
                Designed to feel like an instrument.
              </h2>
            </div>
            <p className="max-w-md text-sm text-white/55 sm:text-base">
              Every interaction — from vinyl physics to album-tinted ambiance — is
              crafted to put your music front and center.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {/* Feature 1: Vinyl Visualizer */}
            <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-bg_01 p-7 transition-colors duration-300 hover:border-p_0/40 md:col-span-7">
              <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-p_0/15 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-p_0/15 text-p_0">
                <Disc3 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Audio-Reactive Vinyl Mode</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
                Click any cover in the player to expand the 3D tilt sleeve, pull out a
                live spinning vinyl, and watch the backdrop pulse in real time with
                the Web Audio API frequency analyzer.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-white/75">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  3D Perspective Tilt
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  FFT Beat Reactivity
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  Fullscreen Immersion
                </span>
              </div>
            </article>

            {/* Feature 2: Lossless Audio */}
            <article className="rounded-3xl border border-white/10 bg-bg_01 p-7 transition-colors duration-300 hover:border-p_0/40 md:col-span-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                <AudioLines className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Lossless FLAC & MP3</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60 sm:text-base">
                Stream studio-grade FLAC masters alongside your favorite MP3s with
                instant seeking, shuffle, and seamless looping.
              </p>
              <div className="mt-6 flex items-center gap-2 font-mono text-xs">
                <span className="rounded-lg bg-p_0/20 px-2.5 py-1 font-bold text-p_0">
                  FLAC
                </span>
                <span className="rounded-lg bg-white/10 px-2.5 py-1 text-white/80">
                  320kbps MP3
                </span>
                <span className="rounded-lg bg-white/10 px-2.5 py-1 text-white/80">
                  WebAudio
                </span>
              </div>
            </article>

            {/* Feature 3: Adaptive Palette */}
            <article className="rounded-3xl border border-white/10 bg-bg_01 p-7 transition-colors duration-300 hover:border-p_0/40 md:col-span-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                <Headphones className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Adaptive Album Atmosphere</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60 sm:text-base">
                The interface shifts its ambient palette to match every record in your
                rotation — click a swatch to feel it live.
              </p>
              <div className="mt-6 flex items-center gap-2.5">
                {albumsData.map((album, idx) => (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => selectAlbum(idx)}
                    title={album.name}
                    className={`h-7 w-7 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                      idx === activeAlbumIndex ? 'scale-110 border-white' : 'border-white/20'
                    }`}
                    style={{ backgroundColor: getAccentColor(album.bgColor) }}
                  />
                ))}
              </div>
            </article>

            {/* Feature 4: Effortless Controls */}
            <article className="rounded-3xl border border-white/10 bg-bg_01 p-7 transition-colors duration-300 hover:border-p_0/40 md:col-span-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-p_0/15 text-p_0">
                <Keyboard className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">Zero-Friction Controls</h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base">
                Collapsible sidebar, precision hover-preview scrubbing, and quick
                keyboard shortcuts keep your hands moving without breaking flow.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/70">
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-bg_02 px-3 py-2">
                  <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-white">F</kbd>
                  Fullscreen visualizer
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-bg_02 px-3 py-2">
                  <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-white">Esc</kbd>
                  Close overlay
                </span>
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-bg_02 px-3 py-2">
                  <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-white">Click</kbd>
                  Pull vinyl out
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* Curated Library Preview */}
        <section id="library" className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-p_0">
                Inside JWL
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
                Ready to spin right now.
              </h2>
            </div>
            <Link
              to="/app"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-p_0 transition-colors hover:text-white"
            >
              Browse full player
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {albumsData.map((album, idx) => {
              const isSelected = idx === activeAlbumIndex
              return (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => selectAlbum(idx, true)}
                  className={`group flex cursor-pointer flex-col rounded-2xl border p-3 text-left transition-all duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? 'border-p_0/70 bg-bg_02 shadow-[0_0_28px_rgba(255,6,102,0.2)]'
                      : 'border-white/10 bg-bg_01 hover:border-white/25 hover:bg-bg_02'
                  }`}
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-bg_0">
                    <img
                      src={album.image}
                      alt={album.name}
                      draggable="false"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className={`absolute right-2.5 bottom-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-p_0 text-white shadow-lg transition-all duration-200 ${
                        isSelected && isPlaying
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
                      }`}
                    >
                      {isSelected && isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      )}
                    </span>
                  </div>

                  <p className="mt-3 truncate text-sm font-bold text-white">
                    {album.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-white/50">
                    {album.artist} · {album.trackList.length}{' '}
                    {album.trackList.length === 1 ? 'track' : 'tracks'}
                  </p>
                </button>
              )
            })}

            {/* Jump to Full Player Card */}
            <Link
              to="/app"
              className="group flex flex-col items-center justify-center rounded-2xl border border-dashed border-p_0/40 bg-p_0/5 p-6 text-center transition-all duration-200 hover:-translate-y-1 hover:border-p_0 hover:bg-p_0/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-p_0/20 text-p_0 transition-transform duration-200 group-hover:scale-110">
                <Music2 className="h-6 w-6" />
              </div>
              <p className="mt-4 text-base font-bold text-white">Open Full Library</p>
              <p className="mt-1 text-xs text-white/55">
                All {songsData.length} tracks + Visualizer
              </p>
            </Link>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
          <div className="relative overflow-hidden rounded-3xl border border-p_0/30 bg-linear-to-br from-p_03/80 via-bg_02 to-bg_01 px-8 py-14 text-center sm:px-14 sm:py-20">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-p_0/30 blur-3xl"
              aria-hidden="true"
            />
            <p className="relative text-xs font-bold uppercase tracking-[0.28em] text-p_0">
              Your Music, Your Space
            </p>
            <h2 className="relative mx-auto mt-3 max-w-2xl text-4xl font-black tracking-tight sm:text-6xl">
              Press play and lose yourself in the sound.
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-sm text-white/65 sm:text-base">
              Jump straight into the web player — no downloads, no clutter, just pure
              playback.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/app"
                className="group inline-flex items-center gap-2 rounded-full bg-p_0 px-8 py-4 text-base font-bold text-white shadow-[0_0_36px_rgba(255,6,102,0.5)] transition-all duration-200 hover:scale-105 hover:bg-p_01"
              >
                Launch JWL Player
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/register"
                className="glass inline-flex items-center rounded-full px-7 py-4 text-base font-semibold text-white transition-all duration-200 hover:scale-105"
              >
                Create account
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <img
              src={images.logoJWL}
              alt="JWL"
              draggable="false"
              className="h-6 w-auto opacity-80"
            />
            <span className="text-xs text-white/40">
              Built with React, Tailwind CSS &amp; Web Audio
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium text-white/50">
            <Link to="/app" className="transition-colors hover:text-white">
              Player
            </Link>
            <Link to="/login" className="transition-colors hover:text-white">
              Log in
            </Link>
            <Link to="/register" className="transition-colors hover:text-white">
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
