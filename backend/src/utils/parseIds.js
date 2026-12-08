export function parseIdList(value) {
    if (value === undefined || value === null || value === '') return undefined

    if (Array.isArray(value)) {
        return value.map(Number).filter((id) => Number.isInteger(id) && id > 0)
    }

    if (typeof value === 'string') {
        const trimmed = value.trim()
        if (trimmed.startsWith('[')) {
            try {
                const parsed = JSON.parse(trimmed)
                if (Array.isArray(parsed)) {
                    return parsed.map(Number).filter((id) => Number.isInteger(id) && id > 0)
                }
            } catch {
                return []
            }
        }
        return trimmed
            .split(',')
            .map((item) => Number(item.trim()))
            .filter((id) => Number.isInteger(id) && id > 0)
    }

    const num = Number(value)
    return Number.isInteger(num) && num > 0 ? [num] : []
}
