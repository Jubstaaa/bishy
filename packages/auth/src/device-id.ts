const STORAGE_KEY = 'bishy.device-id'

let memoryId: string | undefined

export function getDeviceId(): string {
    const stored = readStored()
    if (stored) return stored
    memoryId ??= crypto.randomUUID()
    writeStored(memoryId)
    return memoryId
}

function readStored(): string | undefined {
    try {
        return localStorage.getItem(STORAGE_KEY) ?? undefined
    } catch {
        return memoryId
    }
}

function writeStored(id: string): void {
    try {
        localStorage.setItem(STORAGE_KEY, id)
    } catch {
        memoryId = id
    }
}
