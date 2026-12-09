'use client'

import type { Messages } from '@bishy/i18n'
import type { MotionValue } from 'motion/react'

import { Environment, Html, Lightformer, Sparkles } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
    type ReactElement,
    type ReactNode,
    type RefObject,
    Suspense,
    useEffect,
    useMemo,
    useRef,
} from 'react'
import { type Group, MathUtils, Vector3 } from 'three'

import type { ChapterId } from '@/features/story/chapters'
import type { ScreenProps } from '@/features/story/phone-screens'

import { poseAt } from '@/features/story/chapters'
import { FlyingProps } from '@/features/story/flying-props'
import { Phone, SCREEN_SCALE } from '@/features/story/phone-model'

type LayerCopy = Messages['home']['story']['layers']

const CHIP_SCALE = 0.95
const COMPACT_WIDTH = 1024
const DAMPING = 5

const GLOW = { dark: '#8cc8ff', light: '#2f86ff' } as const

export default function PhoneScene({
    active,
    chapter,
    dark,
    eventSource,
    layers,
    onReady,
    progress,
    screen,
}: {
    active: boolean
    chapter: ChapterId
    dark: boolean
    eventSource: RefObject<HTMLElement | null>
    layers: LayerCopy
    onReady: () => void
    progress: MotionValue<number>
    screen: ScreenProps
}): ReactElement {
    const glow = GLOW[dark ? 'dark' : 'light']
    return (
        <Canvas
            camera={{ fov: 32, position: [0, 0, 12] }}
            dpr={[1, 1.5]}
            eventPrefix="client"
            eventSource={eventSource}
            flat
            frameloop={active ? 'always' : 'never'}
            gl={{
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            }}>
            <ambientLight intensity={dark ? 0.35 : 0.8} />
            <directionalLight intensity={1.4} position={[4, 6, 6]} />
            <Environment resolution={256}>
                <Lightformer
                    color="#9fd2ff"
                    intensity={5}
                    position={[-5, 2, 5]}
                    scale={[8, 2, 1]}
                />
                <Lightformer
                    color="#0075dc"
                    form="ring"
                    intensity={4}
                    position={[5, -2, 4]}
                    scale={4}
                />
                <Lightformer
                    color="#ffffff"
                    intensity={2}
                    position={[0, 6, -3]}
                    scale={[12, 1, 1]}
                />
            </Environment>
            <Suspense fallback={null}>
                <Stage>
                    <Rig progress={progress}>
                        {explode => (
                            <Phone
                                chapter={chapter}
                                explode={explode}
                                layers={layers}
                                screen={screen}
                            />
                        )}
                    </Rig>
                    <FlyingProps progress={progress} />
                    <Chips brands={screen.brands} progress={progress} />
                </Stage>
                <Ready onReady={onReady} />
            </Suspense>
            <Sparkles
                color={glow}
                count={60}
                opacity={dark ? 0.7 : 0.5}
                scale={[14, 8, 5]}
                size={2.2}
                speed={0.35}
            />
        </Canvas>
    )
}

function Chips({
    brands,
    progress,
}: {
    brands: ScreenProps['brands']
    progress: MotionValue<number>
}): ReactElement {
    const group = useRef<Group>(null)
    const amount = useRef(0)
    const compact = useThree(state => state.size.width < COMPACT_WIDTH)
    const slots = useMemo(
        () => chipSlots(Math.min(brands.length, compact ? 4 : 6)),
        [brands, compact]
    )
    useFrame((state, delta) => {
        const pose = poseAt(progress.get())
        amount.current = MathUtils.damp(
            amount.current,
            pose.orbit,
            DAMPING,
            delta
        )
        if (!group.current) return
        group.current.position.x = pose.x
        group.current.children.forEach((child, index) => {
            const slot = slots[index]
            if (!slot) return
            const bob = Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.08
            child.position.set(
                slot.x * amount.current,
                slot.y * amount.current + bob,
                slot.z
            )
            child.scale.setScalar(Math.max(amount.current, 0.001))
        })
    })
    return (
        <group ref={group}>
            {brands.slice(0, slots.length).map(brand => (
                <Html
                    distanceFactor={
                        SCREEN_SCALE * CHIP_SCALE * (compact ? 0.6 : 1)
                    }
                    key={brand.id}
                    pointerEvents="none"
                    sprite
                    transform>
                    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-2 pe-4 shadow-lg shadow-brand/20">
                        <span className="flex h-11 w-24 items-center justify-center overflow-hidden rounded-xl bg-white">
                            {/* eslint-disable-next-line @next/next/no-img-element -- drawn inside the 3D scene, Next's loader cannot size it */}
                            <img
                                alt=""
                                className="size-full object-cover"
                                src={brand.logo}
                            />
                        </span>
                        <span className="text-lg font-bold whitespace-nowrap text-primary-ink">
                            {brand.discount}
                        </span>
                    </div>
                </Html>
            ))}
        </group>
    )
}

function chipSlots(count: number): { x: number; y: number; z: number }[] {
    return Array.from({ length: count }, (_, index) => {
        const angle = (index / count) * Math.PI * 2 + 0.4
        return {
            x: Math.cos(angle) * 2.3,
            y: Math.sin(angle) * 2.2,
            z: 0.6 + (index % 3) * 0.35,
        }
    })
}

function Ready({ onReady }: { onReady: () => void }): null {
    useEffect(() => {
        onReady()
    }, [onReady])
    return null
}

function Rig({
    children,
    progress,
}: {
    children: (explode: RefObject<number>) => ReactNode
    progress: MotionValue<number>
}): ReactElement {
    const group = useRef<Group>(null)
    const explode = useRef(0)
    const target = useMemo(() => new Vector3(), [])
    useFrame(({ pointer }, delta) => {
        const node = group.current
        if (!node) return
        const pose = poseAt(progress.get())
        target.set(pose.x, pose.y, 0)
        node.position.x = MathUtils.damp(
            node.position.x,
            target.x,
            DAMPING,
            delta
        )
        node.position.y = MathUtils.damp(
            node.position.y,
            target.y,
            DAMPING,
            delta
        )
        const [x, y, z] = pose.rotation
        node.rotation.x = MathUtils.damp(
            node.rotation.x,
            x - pointer.y * 0.12,
            DAMPING,
            delta
        )
        node.rotation.y = MathUtils.damp(
            node.rotation.y,
            y + pointer.x * 0.2,
            DAMPING,
            delta
        )
        node.rotation.z = MathUtils.damp(node.rotation.z, z, DAMPING, delta)
        explode.current = MathUtils.damp(
            explode.current,
            pose.explode,
            DAMPING,
            delta
        )
    })
    return <group ref={group}>{children(explode)}</group>
}

function Stage({ children }: { children: ReactNode }): ReactElement {
    const compact = useThree(state => state.size.width < COMPACT_WIDTH)
    return (
        <group
            position={compact ? [-1.3, -1.7, 0] : [0, 0, 0]}
            scale={compact ? 0.6 : 1}>
            {children}
        </group>
    )
}
