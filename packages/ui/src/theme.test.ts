import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('theme.css', import.meta.url), 'utf8')

describe('brand theme', () => {
    it('builds on the Untitled UI kit and no longer on HeroUI', () => {
        expect(css).toContain("@import './kit/styles/kit.css'")
        expect(css).not.toContain('@heroui')
    })

    it('exposes the brand blue as a Tailwind color', () => {
        expect(css).toMatch(/--color-brand:\s*#008cff/i)
    })

    it('puts Maven Pro first in the sans stack and uses it for body and display text', () => {
        expect(css).toMatch(/--font-sans:\s*var\(--font-maven-pro\)/)
        expect(css).toContain('--font-body: var(--font-sans)')
        expect(css).toContain('--font-display: var(--font-sans)')
    })

    it('exposes the accent colors of the solution cards as Tailwind colors', () => {
        for (const name of ['green', 'orange', 'pink', 'purple']) {
            expect(css).toMatch(new RegExp(`--color-solution-${name}:\\s*#`))
        }
    })

    it('turns the kit tokens dark under data-theme dark for the security section', () => {
        expect(css).toMatch(
            /\[data-theme='dark'\][^}]*--color-bg-primary:\s*#000000/
        )
        expect(css).toMatch(
            /\[data-theme='dark'\][^}]*--color-text-primary:\s*#f3f3f3/
        )
    })
})
