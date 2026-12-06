import { describe, expect, it } from 'vitest'

import { readBase64 } from './read-base64'

describe('readBase64', () => {
    it('returns the file as plain base64 without the data URL prefix', async () => {
        const file = new Blob(['bishy'], { type: 'video/mp4' })
        expect(await readBase64(file)).toBe(btoa('bishy'))
    })
})
