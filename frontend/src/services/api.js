const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem('token')
    const isFormData = options.body instanceof FormData

    const headers = {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
        body: isFormData
            ? options.body
            : options.body !== undefined
                ? JSON.stringify(options.body)
                : undefined,
    })

    if (response.status === 204) {
        return null
    }

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        const message = data?.details?.[0]?.message || data?.error || 'Erro na requisição'
        throw new Error(message)
    }

    return data
}

export function formatDateBR(isoString) {
    if (!isoString) return ''
    const date = new Date(isoString)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleDateString('pt-BR')
}

export function formatDuration(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function getAudioDuration(file) {
    return new Promise((resolve) => {
        if (!file) {
            resolve(0)
            return
        }

        const audio = document.createElement('audio')
        const objectUrl = URL.createObjectURL(file)
        audio.preload = 'metadata'

        const cleanup = (value) => {
            URL.revokeObjectURL(objectUrl)
            resolve(value)
        }

        audio.onloadedmetadata = () => {
            const secs = Number.isFinite(audio.duration) ? Math.floor(audio.duration) : 0
            cleanup(secs)
        }
        audio.onerror = () => cleanup(0)
        audio.src = objectUrl
    })
}

export default API_URL
