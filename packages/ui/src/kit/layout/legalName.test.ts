import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('legal name of the footer', () => {
    it('is spelled exactly as in the legal documents', () => {
        const legalName = 'Bishy Yazılım Ticaret ve Sanayi Ltd.'

        for (const document of [
            'kvkk',
            'aydinlatma-metni',
            'kullanim-sozlesmesi',
        ]) {
            const source = readFileSync(
                new URL(
                    `../../../../content/src/legal/${document}.mdx`,
                    import.meta.url
                ),
                'utf8'
            )

            expect(source).toContain(legalName)
        }
    })
})
