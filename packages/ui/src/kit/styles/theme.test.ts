import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync(new URL('theme.css', import.meta.url), 'utf8')
const darkStart = css.indexOf('.dark {')
const lightCss = css.slice(0, darkStart)
const darkCss = css.slice(darkStart)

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
    it.each([
        ['light solid', lightCss, '--color-bg-brand-solid'],
        ['light solid hover', lightCss, '--color-bg-brand-solid_hover'],
        ['dark solid', darkCss, '--color-bg-brand-solid'],
        ['dark solid hover', darkCss, '--color-bg-brand-solid_hover'],
    ])(
        'keeps white text on the brand %s at AA contrast',
        (_name, source, token) => {
            expect(
                contrastWithWhite(resolve(source, token))
            ).toBeGreaterThanOrEqual(4.5)
        }
    )

    it('keeps the brand blue for accents', () => {
        expect(resolve(css, '--color-brand-600')).toEqual([10, 140, 255])
    })

    it('uses Inter and the class based dark variant', () => {
        expect(css).toMatch(/Inter Variable/)
        expect(
            readFileSync(new URL('kit-base.css', import.meta.url), 'utf8')
        ).toContain('@custom-variant dark (&:where(.dark, .dark *))')
    })
})
