import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
    existsSync,
    mkdirSync,
    readdirSync,
    readFileSync,
    renameSync,
    rmSync,
    writeFileSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import {
    DEVICES,
    FRAME_RATE,
    HERO_FRAMES_MANIFEST,
    HERO_MEDIA_MANIFEST,
    MEDIA_DIRECTORY,
} from '../src/features/landing/heroMedia'

interface FrameEntry {
    key: string
    sha256: string
}

const ROOT = resolve(import.meta.dirname, '..')
const MEDIA = join(ROOT, 'public', MEDIA_DIRECTORY)

function encode(source: string, device: string, output: string): void {
    execFileSync(
        'ffmpeg',
        [
            '-y',
            '-framerate',
            String(FRAME_RATE),
            '-i',
            join(source, device, 'tr', 'frame_%d.jpg'),
            '-c:v',
            'libx264',
            '-preset',
            'slow',
            '-crf',
            '22',
            '-g',
            '1',
            '-pix_fmt',
            'yuv420p',
            '-movflags',
            '+faststart',
            output,
        ],
        { stdio: 'inherit' }
    )
}

function frames(source: string): FrameEntry[] {
    return DEVICES.flatMap(device =>
        readdirSync(join(source, device, 'tr'))
            .filter(name => name.endsWith('.jpg'))
            .map(name => {
                const key = `${device}/tr/${name}`
                return { key, sha256: sha256(join(source, key)) }
            })
    ).toSorted((a, b) => a.key.localeCompare(b.key))
}

function sha256(path: string): string {
    return createHash('sha256').update(readFileSync(path)).digest('hex')
}

function verify(source: string): void {
    const expected = JSON.parse(
        readFileSync(join(ROOT, HERO_FRAMES_MANIFEST), 'utf8')
    ) as FrameEntry[]
    const actual = new Map(
        frames(source).map(entry => [entry.key, entry.sha256])
    )
    for (const entry of expected) {
        if (actual.get(entry.key) !== entry.sha256) {
            throw new Error(
                `${entry.key} differs from the manifest; refusing to encode`
            )
        }
    }
    if (actual.size !== expected.length) {
        throw new Error('The source has frames that the manifest does not list')
    }
}

const { values } = parseArgs({
    options: { init: { type: 'boolean' }, source: { type: 'string' } },
})
if (values.source === undefined) {
    throw new Error(
        'Usage: bun run assets:hero --source <old public/images/sequence> [--init]'
    )
}
const source = resolve(values.source)
if (values.init) {
    writeFileSync(
        join(ROOT, HERO_FRAMES_MANIFEST),
        `${JSON.stringify(frames(source), null, 4)}\n`
    )
} else {
    verify(source)
}

mkdirSync(MEDIA, { recursive: true })
const media: Record<string, { file: string; sha256: string; size: number }> = {}
for (const device of DEVICES) {
    const temporary = join(MEDIA, `${device}.tmp.mp4`)
    encode(source, device, temporary)
    const hash = sha256(temporary)
    const file = `hero-${device}.${hash.slice(0, 12)}.mp4`
    for (const stale of readdirSync(MEDIA).filter(name =>
        name.startsWith(`hero-${device}.`)
    )) {
        rmSync(join(MEDIA, stale))
    }
    renameSync(temporary, join(MEDIA, file))
    media[device] = {
        file,
        sha256: hash,
        size: readFileSync(join(MEDIA, file)).byteLength,
    }
}
writeFileSync(
    join(ROOT, HERO_MEDIA_MANIFEST),
    `${JSON.stringify(media, null, 4)}\n`
)
console.log(existsSync(MEDIA) ? JSON.stringify(media, null, 2) : '')
