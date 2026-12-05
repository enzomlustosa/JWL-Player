import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  AudioLines,
  ImagePlus,
  Music2,
  Pause,
  Play,
  Upload,
  Volume2,
} from 'lucide-react'
import { landingAssets } from './assets'
import { images } from '../../assets/js/assets'
import './Landing.css'

function Landing() {
  const [audioFile, setAudioFile] = React.useState(null)
  const [coverFile, setCoverFile] = React.useState(null)
  const [audioUrl, setAudioUrl] = React.useState('')
  const [coverUrl, setCoverUrl] = React.useState('')
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [volume, setVolume] = React.useState(0.7)
  const [playbackError, setPlaybackError] = React.useState('')
  const [progressPct, setProgressPct] = React.useState(0)

  const audioRef = React.useRef(null)
  const audioUrlRef = React.useRef('')
  const coverUrlRef = React.useRef('')
  const cardRef = React.useRef(null)
  const audioContextRef = React.useRef(null)
  const analyserRef = React.useRef(null)
  const animationFrameRef = React.useRef(null)

  React.useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.volume = volume
  }, [audioUrl, volume])

  React.useEffect(() => {
    const audio = audioRef.current
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      if (audio) audio.pause()
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current)
      if (coverUrlRef.current) URL.revokeObjectURL(coverUrlRef.current)
      if (audioContextRef.current) {
        audioContextRef.current.close().catch((error) => {
          console.error('Could not close the audio analyser.', error)
        })
      }
    }
  }, [])

  const stopAnalyzing = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
    if (cardRef.current) {
      cardRef.current.style.boxShadow = ''
    }
  }

  const startAnalyzing = () => {
    const analyser = analyserRef.current
    if (!analyser) return

    const samples = new Uint8Array(analyser.frequencyBinCount)
    let smoothedPeak = 0

    const measurePeak = () => {
      analyser.getByteFrequencyData(samples)
      const mids = samples.slice(2, 12)
      const midAverage =
        mids.reduce((sum, sample) => sum + sample, 0) / mids.length
      const normalized = Math.max(0, (midAverage - 80) / (200 - 80))
      const peak = normalized ** 3

      smoothedPeak = Math.max(peak, smoothedPeak * 0.88)
      if (cardRef.current) {
        const blur = Math.round(12 + smoothedPeak * 42)
        const opacity = (0.08 + smoothedPeak * 0.5).toFixed(3)
        cardRef.current.style.boxShadow = `0 18px 48px rgba(0,0,0,.42), 0 0 ${blur}px rgba(255,6,102,${opacity})`
      }

      if (audioRef.current && !audioRef.current.paused) {
        animationFrameRef.current = requestAnimationFrame(measurePeak)
      }
    }

    stopAnalyzing()
    animationFrameRef.current = requestAnimationFrame(measurePeak)
  }

  const togglePlayback = async () => {
    const audio = audioRef.current
    if (!audio || !audioUrl) return

    setPlaybackError('')
    if (!audioContextRef.current) {
      try {
        const context = new window.AudioContext()
        const analyser = context.createAnalyser()
        const source = context.createMediaElementSource(audio)
        analyser.fftSize = 256
        source.connect(analyser)
        analyser.connect(context.destination)
        audioContextRef.current = context
        analyserRef.current = analyser
      } catch (error) {
        console.error('Could not initialize the audio analyser.', error)
        setPlaybackError('Audio analysis is unavailable in this browser.')
        return
      }
    }

    if (audio.paused) {
      try {
        await audioContextRef.current.resume()
        await audio.play()
      } catch (error) {
        console.error('Could not play the selected audio file.', error)
        setPlaybackError('This audio file could not be played.')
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
    setProgressPct(0)
    stopAnalyzing()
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
    setProgressPct((audio.currentTime / audio.duration) * 100)
  }

  return (
    <div className="barlow relative min-h-screen overflow-hidden text-white">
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
        <Link to="/" aria-label="JWL home">
          <img
            src={images.logoJWL}
            alt="JWL"
            draggable="false"
            className="h-8 w-auto object-contain select-none sm:h-9"
          />
        </Link>
        <Link
          to="/app"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white"
        >
          Open player
          <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      <main className="relative z-1 flex min-h-screen items-center justify-center px-5 pb-10 pt-28 sm:px-8">
        <section className="jwl-landing-content flex w-full max-w-2xl flex-col items-center text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-white/65 sm:text-sm">
            JWL Player
          </p>
          <h1 className="max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Your tracks,
            <span className="block text-p_0">all in one jewel case.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
            A personal library for the audio you already own. Add a track, choose
            its artwork, and make the player yours.
          </p>

          <div
            ref={cardRef}
            className="jwl-upload-card mt-9 w-full max-w-lg rounded-3xl border border-white/15 bg-[#111113]/80 p-4 text-left backdrop-blur-xl sm:p-5"
          >
            <audio
              ref={audioRef}
              src={audioUrl || undefined}
              onPlay={() => {
                setIsPlaying(true)
                startAnalyzing()
              }}
              onPause={() => {
                setIsPlaying(false)
                stopAnalyzing()
              }}
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => {
                setIsPlaying(false)
                setProgressPct(100)
                stopAnalyzing()
              }}
              onError={() => {
                setIsPlaying(false)
                stopAnalyzing()
                setPlaybackError('This audio file could not be loaded.')
              }}
            />

            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:h-24 sm:w-24">
                {coverUrl ? (
                  <img
                    src={coverUrl}
                    alt="Selected cover artwork"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-white/35">
                    <Music2 className="h-8 w-8" />
                  </div>
                )}
                <label
                  htmlFor="jwl-cover-upload"
                  title="Choose cover art"
                  className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/45 text-white opacity-0 transition-opacity hover:opacity-100 focus-within:opacity-100"
                >
                  <ImagePlus className="h-6 w-6" />
                  <span className="sr-only">Choose cover art</span>
                </label>
                <input
                  id="jwl-cover-upload"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleCoverChange}
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                  Your jewel case
                </p>
                <p className="mt-1 truncate text-base font-bold text-white sm:text-lg">
                  {audioFile?.name || 'Add your first track'}
                </p>
                <p className="mt-1 truncate text-sm text-white/45">
                  {coverFile ? coverFile.name : 'Add cover art (optional)'}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <label
                htmlFor="jwl-audio-upload"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-p_0 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-p_01"
              >
                <Upload className="h-4 w-4" />
                {audioFile ? 'Choose another track' : 'Choose audio'}
              </label>
              <label
                htmlFor="jwl-cover-upload"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/75 transition-colors hover:border-white/30 hover:text-white"
              >
                <ImagePlus className="h-4 w-4" />
                {coverFile ? 'Change cover' : 'Add cover'}
              </label>
              <input
                id="jwl-audio-upload"
                type="file"
                accept="audio/*"
                className="sr-only"
                onChange={handleAudioChange}
              />
            </div>

            <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={togglePlayback}
                disabled={!audioUrl}
                aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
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
                  <span>{audioFile ? 'Preview track' : 'Choose an audio file to preview'}</span>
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
                aria-label="Preview volume"
                className="jwl-volume-control w-20 cursor-pointer accent-p_0 sm:w-24"
              />
            </div>

            {playbackError && (
              <p role="alert" className="mt-3 text-sm text-red-300">
                {playbackError}
              </p>
            )}
            <p className="mt-3 text-center text-xs text-white/35">
              Local preview only — your files are not uploaded or saved.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Landing
