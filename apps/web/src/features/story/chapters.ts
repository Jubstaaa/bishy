export const CHAPTERS = [
    'wallet',
    'cashback',
    'transfer',
    'security',
    'app',
] as const

export type ChapterId = (typeof CHAPTERS)[number]

export interface Pose {
    explode: number

    orbit: number
    rotation: readonly [number, number, number]
    x: number
    y: number
}

const TURN = Math.PI * 2

const POSES: Record<ChapterId, Pose> = {
    app: { explode: 0, orbit: 0, rotation: [0, TURN * 2, 0], x: 2.2, y: 0 },
    cashback: {
        explode: 0,
        orbit: 1,
        rotation: [0.04, TURN - 0.18, 0.03],
        x: 2.2,
        y: 0,
    },
    security: {
        explode: 1,
        orbit: 0,
        rotation: [0.28, TURN + 0.7, -0.1],
        x: 1.7,
        y: -0.1,
    },
    transfer: {
        explode: 0,
        orbit: 0,
        rotation: [-0.06, TURN + 0.28, -0.04],
        x: 2.2,
        y: 0.05,
    },
    wallet: {
        explode: 0,
        orbit: 0,
        rotation: [0.1, -0.42, 0.07],
        x: 2.2,
        y: 0,
    },
}

export function nearestChapter(progress: number): number {
    const { from, mix, to } = chapterAt(progress)
    return mix < 0.5 ? from : to
}

export function poseAt(progress: number): Pose {
    const { from, mix, to } = chapterAt(progress)
    const a = POSES[CHAPTERS[from] ?? 'wallet']
    const b = POSES[CHAPTERS[to] ?? 'wallet']
    return {
        explode: lerp(a.explode, b.explode, mix),
        orbit: lerp(a.orbit, b.orbit, mix),
        rotation: [
            lerp(a.rotation[0], b.rotation[0], mix),
            lerp(a.rotation[1], b.rotation[1], mix),
            lerp(a.rotation[2], b.rotation[2], mix),
        ],
        x: lerp(a.x, b.x, mix),
        y: lerp(a.y, b.y, mix),
    }
}

function chapterAt(progress: number): {
    from: number
    mix: number
    to: number
} {
    const last = CHAPTERS.length - 1
    const at = Math.min(Math.max(progress, 0), 1) * last
    const from = Math.min(Math.floor(at), last)
    const to = Math.min(from + 1, last)
    return { from, mix: smoothstep(0.3, 0.85, at - from), to }
}

function lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t
}

function smoothstep(edge0: number, edge1: number, x: number): number {
    const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1)
    return t * t * (3 - 2 * t)
}
