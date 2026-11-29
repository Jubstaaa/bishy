import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('theme.css', import.meta.url), 'utf8')

describe('brand theme', () => {
    it('sets the light primary', () => {
        expect(css).toMatch(/--accent:\s*#088cff/i)
    })

    it('sets the dark primary', () => {
        expect(css).toMatch(/\.dark[^}]*--accent:\s*#006fee/i)
    })

    it('exposes the brand blue as a Tailwind color', () => {
        expect(css).toMatch(/--brand:\s*#008cff/i)
        expect(css).toContain('--color-brand: var(--brand)')
    })

    it('puts Maven Pro first in the sans stack', () => {
        expect(css).toMatch(/--font-sans:\s*var\(--font-maven-pro\)/)
    })

    it('exposes the accent colors of the solution cards as Tailwind colors', () => {
        for (const name of ['green', 'orange', 'pink', 'purple']) {
            expect(css).toContain(
                `--color-solution-${name}: var(--solution-${name})`
            )
        }
    })
})
