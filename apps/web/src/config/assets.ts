export interface AssetEntry {
    contentType: string
    key: string
    sha256: string
    size: number
}

export const COMMITTED_MANIFEST = 'assets.committed.json'
export const MAX_COMMITTED_BYTES = 1_048_576
export const DOCUMENTS_PREFIX = 'docs/'
export const MAX_DOCUMENT_BYTES = 2_097_152

export function maxBytes(key: string): number {
    return key.startsWith(DOCUMENTS_PREFIX)
        ? MAX_DOCUMENT_BYTES
        : MAX_COMMITTED_BYTES
}
