import type { Messages } from '@bishy/i18n'

import { Html, useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import {
    type ReactElement,
    type ReactNode,
    type RefObject,
    useMemo,
    useRef,
} from 'react'
import {
    Box3,
    DoubleSide,
    Group,
    Mesh,
    MeshStandardMaterial,
    Vector3,
} from 'three'

import type { ChapterId } from '@/features/story/chapters'

import {
    PhoneScreens,
    SCREEN,
    type ScreenProps,
} from '@/features/story/phone-screens'

type LayerCopy = Messages['home']['story']['layers']

export const MODELS = {
    bag: '/models/paper-shopping-bag.glb',
    coin: '/models/gold-coin.glb',
    lock: '/models/steel-padlock.glb',
    phone: '/models/iphone.glb',
} as const

const PHONE_WIDTH = 2
const PHONE_HEIGHT = 4.05
const SCREEN_WIDTH = 1.86
const SCREEN_RADIUS_PX = 40
const SCREEN_FACE = 0.162
const BODY = /metalframe|basecolor|backpanel|Material\.00[5-7]/
const BODY_METAL = new MeshStandardMaterial({
    color: '#b9c6d8',
    metalness: 0.9,
    roughness: 0.3,
})
const SCREEN_OFF = new MeshStandardMaterial({
    color: '#05070c',
    metalness: 0.2,
    roughness: 0.15,
    side: DoubleSide,
})
const PHONE_TINTS = [
    { material: BODY_METAL, only: BODY },
    { material: SCREEN_OFF, only: /screen/ },
]

export const SCREEN_SCALE = (SCREEN_WIDTH / SCREEN.width) * 400

const SPREAD = { body: -1, lock: 0, screen: 1.2 }
const LABEL_LAYER: [number, number] = [16777300, 16777290]

export interface Tint {
    material: MeshStandardMaterial
    only?: RegExp
}

export function Phone({
    chapter,
    explode,
    layers,
    screen,
}: {
    chapter: ChapterId
    explode: RefObject<number>
    layers: LayerCopy
    screen: ScreenProps
}): ReactElement {
    const phone = useModel(MODELS.phone, PHONE_HEIGHT, PHONE_TINTS)
    return (
        <>
            <Layer
                explode={explode}
                labels={[{ left: true, text: layers.kvkk, y: -1.4 }]}
                spread={SPREAD.body}>
                <primitive object={phone} rotation={[0, Math.PI / 2, 0]} />
            </Layer>
            <Lock explode={explode} layers={layers} />
            <Layer
                explode={explode}
                labels={[{ text: layers.biometric, y: 1.6 }]}
                spread={SPREAD.screen}>
                <FacingScreen>
                    <PhoneScreens active={chapter} {...screen} />
                </FacingScreen>
            </Layer>
        </>
    )
}

export function useModel(
    path: string,
    size: number,
    tints: readonly Tint[] = []
): Group {
    const { scene } = useGLTF(path, false, false)
    return useMemo(() => {
        const object = scene.clone(true)
        const box = new Box3().setFromObject(object)
        const width = box.max.x - box.min.x
        const height = box.max.y - box.min.y
        const scale = size / Math.max(width, height)
        object.scale.setScalar(scale)
        const center = box.getCenter(box.min.clone())
        object.position.copy(center.multiplyScalar(-scale))
        object.traverse(child => {
            if (!(child instanceof Mesh)) return
            const source = child.material as MeshStandardMaterial
            const tint = tints.find(
                item => item.only?.test(source.name) ?? true
            )
            if (!tint) return
            const tinted = tint.material.clone()
            tinted.normalMap = source.normalMap
            tinted.side =
                tint.material.side === DoubleSide ? DoubleSide : source.side
            child.material = tinted
        })
        const group = new Group()
        group.add(object)
        return group
    }, [scene, size, tints])
}

const CHROME = new MeshStandardMaterial({
    color: '#dfe6ef',
    metalness: 1,
    roughness: 0.22,
})

const FORWARD = new Vector3(0, 0, 1)

interface Label {
    left?: boolean
    text: string
    y: number
}

function FacingScreen({ children }: { children: ReactNode }): ReactElement {
    const group = useRef<Group>(null)
    const glass = useRef<HTMLDivElement>(null)
    const normal = useMemo(() => new Vector3(), [])
    const toCamera = useMemo(() => new Vector3(), [])
    useFrame(({ camera }) => {
        const node = group.current
        if (!node) return
        node.getWorldPosition(toCamera)
        toCamera.subVectors(camera.position, toCamera)
        normal.copy(FORWARD).transformDirection(node.matrixWorld)
        const facing = normal.dot(toCamera) > 0
        if (glass.current) {
            glass.current.style.visibility = facing ? 'visible' : 'hidden'
        }
    })
    return (
        <group ref={group}>
            <Html
                distanceFactor={SCREEN_SCALE}
                pointerEvents="none"
                position={[0, 0, SCREEN_FACE]}
                transform>
                <div
                    className="overflow-hidden"
                    ref={glass}
                    style={{ borderRadius: SCREEN_RADIUS_PX }}>
                    {children}
                </div>
            </Html>
        </group>
    )
}

function Layer({
    children,
    explode,
    labels,
    spread,
}: {
    children: ReactNode
    explode: RefObject<number>
    labels: Label[]
    spread: number
}): ReactElement {
    const group = useRef<Group>(null)
    useFrame(() => {
        if (group.current) group.current.position.z = spread * explode.current
    })
    return (
        <group ref={group}>
            {children}
            {labels.map(label => (
                <Tag explode={explode} key={label.text} label={label} />
            ))}
        </group>
    )
}

const LOCK_TINTS = [{ material: CHROME }]

function Lock({
    explode,
    layers,
}: {
    explode: RefObject<number>
    layers: LayerCopy
}): ReactElement {
    const lock = useModel(MODELS.lock, 1.5, LOCK_TINTS)
    const holder = useRef<Group>(null)
    useFrame(state => {
        const node = holder.current
        if (!node) return
        node.scale.setScalar(Math.max(explode.current, 0.001))
        node.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.4
    })
    return (
        <Layer
            explode={explode}
            labels={[
                { text: layers.encryption, y: -0.4 },
                { left: true, text: layers.fraud, y: 0.5 },
            ]}
            spread={SPREAD.lock}>
            <group ref={holder}>
                <primitive object={lock} />
            </group>
        </Layer>
    )
}

function Tag({
    explode,
    label,
}: {
    explode: RefObject<number>
    label: Label
}): ReactElement {
    const tag = useRef<HTMLDivElement>(null)
    useFrame(() => {
        if (tag.current) {
            tag.current.style.opacity = explode.current > 0.6 ? '1' : '0'
        }
    })
    return (
        <Html
            pointerEvents="none"
            position={[
                label.left === true
                    ? -PHONE_WIDTH / 2 - 0.1
                    : PHONE_WIDTH / 2 + 0.1,
                label.y,
                0,
            ]}
            zIndexRange={LABEL_LAYER}>
            <div
                className={`flex items-center gap-2 rounded-full border border-glow/40 bg-card px-3 py-1.5 text-xs font-semibold whitespace-nowrap shadow-lg shadow-glow/30 transition-opacity duration-500 ${label.left === true ? '-translate-x-full' : ''}`}
                ref={tag}
                style={{ opacity: 0 }}>
                <span className="size-1.5 rounded-full bg-glow" />
                {label.text}
            </div>
        </Html>
    )
}

for (const path of Object.values(MODELS)) useGLTF.preload(path, false, false)
