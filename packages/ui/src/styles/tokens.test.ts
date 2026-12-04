import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('tokens.css', import.meta.url), 'utf8')

describe('shadcn theme', () => {
    it('keeps the Bishy blue #008cff as the brand colour', () => {
        expect(css).toMatch(/--brand:\s*oklch\(0\.641 0\.197 253\)/)
        expect(css).toContain('--color-brand: var(--brand)')
    })

    it('uses the darker #0075dc for primary, so white text on it meets AA', () => {
        expect(css).toMatch(/--primary:\s*oklch\(0\.567 0\.18 253\.9\)/)
        expect(css).toMatch(/--primary-foreground:\s*oklch\(0\.985 0 0\)/)
    })

    it('sets Maven Pro first in the sans stack', () => {
        expect(css).toMatch(
            /--font-sans:\s*var\(--font-maven-pro, 'Maven Pro Variable'\)/
        )
    })
})
