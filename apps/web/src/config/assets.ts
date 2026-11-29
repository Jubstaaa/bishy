export interface AssetEntry {
    contentType: string
    key: string
    sha256: string
    size: number
}

export const COMMITTED_MANIFEST = 'assets.committed.json'
export const MAX_COMMITTED_BYTES = 1_048_576
