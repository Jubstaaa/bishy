import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('theme.css', import.meta.url), 'utf8')

const channel = (value: number): number => {
    const scaled = value / 255

    return scaled <= 0.03928
        ? scaled / 12.92
        : ((scaled + 0.055) / 1.055) ** 2.4
}

const luminance = ([red, green, blue]: number[]): number =>
    0.2126 * channel(red ?? 0) +
    0.7152 * channel(green ?? 0) +
    0.0722 * channel(blue ?? 0)

const contrastWithWhite = (rgb: number[]): number =>
    1.05 / (luminance(rgb) + 0.05)

const resolve = (source: string, token: string): number[] => {
    const declaration = new RegExp(`${token}:\\s*([^;]+);`).exec(source)?.[1]
    if (!declaration) throw new Error(`${token} is not defined`)

    const reference = /var\((--[\w-]+)\)/.exec(declaration)?.[1]
    if (reference) return resolve(css, reference)

    const channels = /rgb\((\d+) (\d+) (\d+)\)/.exec(declaration)
    if (!channels) throw new Error(`${token} is not an rgb colour`)

    return channels.slice(1).map(Number)
}

describe('kit theme', () => {
    it.each(['--color-bg-brand-solid', '--color-bg-brand-solid_hover'])(
        'keeps white text on %s at AA contrast',
        token => {
            expect(
                contrastWithWhite(resolve(css, token))
            ).toBeGreaterThanOrEqual(4.5)
        }
    )

    it('keeps the brand blue for accents', () => {
        expect(resolve(css, '--color-brand-600')).toEqual([10, 140, 255])
    })

    it('uses Inter and keeps the browser UI light', () => {
        expect(css).toMatch(/Inter Variable/)
        expect(
            readFileSync(new URL('kit.css', import.meta.url), 'utf8')
        ).toMatch(/:root \{\s+color-scheme: light;/)
    })
})
