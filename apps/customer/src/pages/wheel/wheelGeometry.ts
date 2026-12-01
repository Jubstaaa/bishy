const FULL_TURN = 360
const SPIN_TURNS = 6
const CENTER = 100
const RADIUS = 96

export function labelPosition(index: number, count: number) {
    const step = FULL_TURN / count
    return {
        ...pointOnCircle((index + 0.5) * step, RADIUS * 0.68),
        angle: (index + 0.5) * step,
    }
}

export function rotationForResult(
    current: number,
    index: number,
    count: number
): number {
    const step = FULL_TURN / count
    const landing = FULL_TURN - (index + 0.5) * step
    const base = current - (current % FULL_TURN)
    return base + SPIN_TURNS * FULL_TURN + landing
}

export function segmentPath(index: number, count: number): string {
    const step = FULL_TURN / count
    const start = pointOnCircle(index * step, RADIUS)
    const end = pointOnCircle((index + 1) * step, RADIUS)
    return `M ${String(CENTER)} ${String(CENTER)} L ${String(start.x)} ${String(start.y)} A ${String(RADIUS)} ${String(RADIUS)} 0 0 1 ${String(end.x)} ${String(end.y)} Z`
}

function pointOnCircle(angleDegrees: number, radius: number) {
    const radians = ((angleDegrees - 90) * Math.PI) / 180
    return {
        x: CENTER + radius * Math.cos(radians),
        y: CENTER + radius * Math.sin(radians),
    }
}
