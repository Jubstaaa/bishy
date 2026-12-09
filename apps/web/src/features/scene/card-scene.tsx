'use client'

import type { Group } from 'three'

import {
    Environment,
    Float,
    Lightformer,
    RoundedBox,
    Sparkles,
} from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
    type ReactElement,
    type ReactNode,
    type RefObject,
    useEffect,
    useRef,
    useState,
} from 'react'
import { DoubleSide, MathUtils } from 'three'

import {
    CARD,
    type CardFaces,
    drawCardFaces,
} from '@/features/scene/card-faces'

const BLUE = '#3aa0ff'
const ORBITS = [
    { radius: 2.6, speed: 0.22, tilt: [1.2, 0.2, 0] },
    { radius: 3.2, speed: -0.16, tilt: [1.45, -0.5, 0.3] },
    { radius: 3.9, speed: 0.1, tilt: [1.05, 0.6, -0.2] },
] as const
const FACE_OFFSET = CARD.depth / 2 + 0.001

export function BishyCard({
    onReady,
}: {
    onReady?: () => void
}): null | ReactElement {
    const [faces, setFaces] = useState<CardFaces>()
    useEffect(() => {
        let current: CardFaces | undefined
        void drawCardFaces().then(drawn => {
            current = drawn
            setFaces(drawn)
            onReady?.()
        })
        return () => {
            current?.front.dispose()
            current?.back.dispose()
        }
    }, [onReady])
    if (!faces) return null
    return (
        <group rotation={[0.08, -0.35, 0.06]}>
            <RoundedBox
                args={[CARD.width, CARD.height, CARD.depth]}
                radius={CARD.radius}
                smoothness={6}>
                <meshPhysicalMaterial
                    clearcoat={1}
                    color="#f4f6f9"
                    iridescence={0.8}
                    metalness={0.15}
                    roughness={0.25}
                />
            </RoundedBox>
            <Face map={faces.front} z={FACE_OFFSET} />
            <Face back map={faces.back} z={-FACE_OFFSET} />
        </group>
    )
}

export default function CardScene({
    active,
    eventSource,
    onReady,
}: {
    active: boolean
    eventSource: RefObject<HTMLElement | null>
    onReady: () => void
}): ReactElement {
    return (
        <Canvas
            camera={{ fov: 32, position: [0, 0, 11] }}
            dpr={[1, 1.75]}
            eventPrefix="client"
            eventSource={eventSource}
            flat
            frameloop={active ? 'always' : 'never'}
            gl={{
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            }}>
            <ambientLight intensity={0.35} />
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
            <PointerRig>
                <Float
                    floatIntensity={0.8}
                    rotationIntensity={0.35}
                    speed={1.3}>
                    <BishyCard onReady={onReady} />
                </Float>
                {ORBITS.map(orbit => (
                    <Orbit key={orbit.radius} {...orbit} />
                ))}
            </PointerRig>
            <Sparkles
                color="#8cc8ff"
                count={70}
                opacity={0.7}
                scale={[12, 7, 5]}
                size={2.2}
                speed={0.35}
            />
        </Canvas>
    )
}

function Face({
    back = false,
    map,
    z,
}: {
    back?: boolean
    map: CardFaces['front']
    z: number
}): ReactElement {
    return (
        <mesh position={[0, 0, z]} rotation={[0, back ? Math.PI : 0, 0]}>
            <planeGeometry args={[CARD.width - 0.02, CARD.height - 0.02]} />
            <meshPhysicalMaterial
                alphaTest={0.5}
                clearcoat={0.5}
                clearcoatRoughness={0.12}
                emissive="#ffffff"
                emissiveIntensity={0.55}
                emissiveMap={map}
                envMapIntensity={0.45}
                iridescence={0.15}
                map={map}
                metalness={0}
                roughness={0.35}
                side={DoubleSide}
            />
        </mesh>
    )
}

function Orbit({
    radius,
    speed,
    tilt,
}: {
    radius: number
    speed: number
    tilt: readonly [number, number, number]
}): ReactElement {
    const spin = useRef<Group>(null)
    useFrame((_, delta) => {
        if (spin.current) spin.current.rotation.z += speed * delta
    })
    return (
        <group rotation={[...tilt]}>
            <group ref={spin}>
                <mesh>
                    <torusGeometry args={[radius, 0.006, 8, 160]} />
                    <meshBasicMaterial
                        color={BLUE}
                        opacity={0.45}
                        transparent
                    />
                </mesh>
                <mesh position={[radius, 0, 0]}>
                    <sphereGeometry args={[0.07, 24, 24]} />
                    <meshStandardMaterial
                        color="#ffffff"
                        emissive={BLUE}
                        emissiveIntensity={3}
                    />
                </mesh>
            </group>
        </group>
    )
}

function PointerRig({ children }: { children: ReactNode }): ReactElement {
    const group = useRef<Group>(null)
    const { viewport } = useThree()
    useFrame(({ pointer }, delta) => {
        if (!group.current) return
        const scroll = Math.min(window.scrollY / window.innerHeight, 1)
        group.current.rotation.y = MathUtils.damp(
            group.current.rotation.y,
            pointer.x * 0.45 + scroll * Math.PI * 0.9,
            4,
            delta
        )
        group.current.rotation.x = MathUtils.damp(
            group.current.rotation.x,
            -pointer.y * 0.25,
            4,
            delta
        )
        group.current.position.y = MathUtils.damp(
            group.current.position.y,
            scroll * 1.2,
            4,
            delta
        )
    })
    return (
        <group position-x={viewport.width * 0.24} ref={group}>
            {children}
        </group>
    )
}
