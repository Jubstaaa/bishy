import type { StaticImageData } from 'next/image'

import wordmark from '@bishy/ui/brand/assets/bishy-wordmark.svg'
import { CanvasTexture, SRGBColorSpace } from 'three'

export const CARD = { depth: 0.035, height: 3.37, radius: 0.14, width: 2.13 }

const PIXELS = 1024
const WIDTH = Math.round((PIXELS * CARD.width) / CARD.height)
const MASTERCARD = { left: '#eb001b', overlap: '#ff5f00', right: '#f79e1b' }

export interface CardFaces {
    back: CanvasTexture
    front: CanvasTexture
}

export async function drawCardFaces(): Promise<CardFaces> {
    const logo = await loadImage(blackWordmark(await svgText()))
    return {
        back: texture(context => {
            drawBack(context)
        }),
        front: texture(context => {
            drawFront(context, logo)
        }),
    }
}

function blackWordmark(svg: string): string {
    const filled = svg.replace('fill="currentColor"', 'fill="#111111"')
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(filled)}`
}

function circle(
    context: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    color: string
) {
    context.fillStyle = color
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.fill()
}

function drawBack(context: CanvasRenderingContext2D): void {
    const pearl = context.createLinearGradient(WIDTH, 0, 0, PIXELS)
    pearl.addColorStop(0, '#f6f7f9')
    pearl.addColorStop(1, '#dfe3e9')
    context.fillStyle = pearl
    context.fillRect(0, 0, WIDTH, PIXELS)
    context.fillStyle = '#111111'
    context.fillRect(WIDTH * 0.62, 0, WIDTH * 0.16, PIXELS)
    context.fillStyle = '#ffffff'
    context.fillRect(WIDTH * 0.12, PIXELS * 0.58, WIDTH * 0.34, PIXELS * 0.06)
}

function drawChip(context: CanvasRenderingContext2D, x: number, y: number) {
    const width = 92
    const height = 116
    const metal = context.createLinearGradient(x, y, x + width, y + height)
    metal.addColorStop(0, '#d9dde3')
    metal.addColorStop(0.5, '#a6adb8')
    metal.addColorStop(1, '#e6e9ee')
    context.fillStyle = metal
    context.beginPath()
    context.roundRect(x, y, width, height, 14)
    context.fill()
    context.strokeStyle = 'rgba(70, 78, 90, 0.45)'
    context.lineWidth = 3
    for (const row of [0.33, 0.66]) {
        context.beginPath()
        context.moveTo(x, y + height * row)
        context.lineTo(x + width, y + height * row)
        context.stroke()
    }
    context.beginPath()
    context.moveTo(x + width / 2, y)
    context.lineTo(x + width / 2, y + height)
    context.stroke()
}

function drawContactless(
    context: CanvasRenderingContext2D,
    x: number,
    y: number
) {
    context.strokeStyle = '#9aa1ab'
    context.lineWidth = 6
    context.lineCap = 'round'
    for (const radius of [16, 30, 44]) {
        context.beginPath()
        context.arc(x - 30, y, radius, -Math.PI / 4, Math.PI / 4)
        context.stroke()
    }
}

function drawFront(
    context: CanvasRenderingContext2D,
    logo: HTMLImageElement
): void {
    const pearl = context.createLinearGradient(0, 0, WIDTH, PIXELS)
    pearl.addColorStop(0, '#ffffff')
    pearl.addColorStop(0.55, '#f1f3f6')
    pearl.addColorStop(1, '#e2e6ec')
    context.fillStyle = pearl
    context.fillRect(0, 0, WIDTH, PIXELS)

    const ratio = logo.naturalHeight / logo.naturalWidth
    context.globalAlpha = 0.09
    const huge = WIDTH * 1.9
    context.drawImage(logo, -WIDTH * 0.12, PIXELS * 0.6, huge, huge * ratio)
    context.globalAlpha = 1

    context.fillStyle = '#9aa1ab'
    context.font = '600 30px "Maven Pro Variable", "Maven Pro", sans-serif'
    context.fillText('ULTRA', WIDTH * 0.1, PIXELS * 0.115)

    drawChip(context, WIDTH * 0.5, PIXELS * 0.07)
    drawContactless(context, WIDTH * 0.82, PIXELS * 0.105)

    const logoWidth = WIDTH * 0.42
    context.drawImage(
        logo,
        WIDTH * 0.1,
        PIXELS * 0.36,
        logoWidth,
        logoWidth * ratio
    )

    drawMastercard(context, WIDTH * 0.66, PIXELS * 0.82)
}

function drawMastercard(
    context: CanvasRenderingContext2D,
    x: number,
    y: number
) {
    const radius = 54
    const gap = radius * 1.2
    circle(context, x, y, radius, MASTERCARD.left)
    circle(context, x + gap, y, radius, MASTERCARD.right)
    context.save()
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.clip()
    circle(context, x + gap, y, radius, MASTERCARD.overlap)
    context.restore()
}

function loadImage(source: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const image = new Image()
        image.addEventListener('load', () => {
            resolve(image)
        })
        image.addEventListener('error', reject)
        image.src = source
    })
}

async function svgText(): Promise<string> {
    const response = await fetch((wordmark as StaticImageData).src)
    return response.text()
}

function texture(
    draw: (context: CanvasRenderingContext2D) => void
): CanvasTexture {
    const canvas = document.createElement('canvas')
    canvas.width = WIDTH
    canvas.height = PIXELS
    const context = canvas.getContext('2d')
    if (context) {
        context.beginPath()
        context.roundRect(
            0,
            0,
            WIDTH,
            PIXELS,
            (CARD.radius / CARD.width) * WIDTH
        )
        context.clip()
        draw(context)
    }
    const result = new CanvasTexture(canvas)
    result.colorSpace = SRGBColorSpace
    result.anisotropy = 8
    return result
}
