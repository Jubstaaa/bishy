export interface AssetEntry {
    contentType: string
    key: string
    sha256: string
    size: number
}

export const COMMITTED_MANIFEST = 'assets.committed.json'
export const REMOTE_MANIFEST = 'assets.remote.json'
export const MAX_COMMITTED_BYTES = 1_048_576
export const SEQUENCE_PREFIX = 'images/sequence/'

export const SEQUENCE_FRAMES = { desktop: 158, mobile: 153 } as const

export type SequenceDevice = keyof typeof SEQUENCE_FRAMES

export function assetUrl(base: string, key: string): string {
    return `${base.replace(/\/$/, '')}/${key}`
}

export function sequenceKey(device: SequenceDevice, index: number): string {
    return `${SEQUENCE_PREFIX}${device}/tr/frame_${String(index)}.jpg`
}
