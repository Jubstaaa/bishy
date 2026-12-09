import type { MotionValue } from 'motion/react'

import { Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { type ReactElement, type ReactNode, useRef } from 'react'
import { type Group, MathUtils, MeshStandardMaterial } from 'three'

import { BishyCard } from '@/features/scene/card-scene'
import { poseAt } from '@/features/story/chapters'
import { MODELS, useModel } from '@/features/story/phone-model'

type Vec3 = [number, number, number]

const DAMPING = 4
const BLUE_COIN = new MeshStandardMaterial({
    color: '#2f86ff',
    metalness: 0.85,
    roughness: 0.28,
})

const COIN_TINTS = [{ material: BLUE_COIN }]

const COINS: { at: Vec3; size: number; spin: Vec3 }[] = [
    { at: [-1.9, 1.5, -0.6], size: 0.7, spin: [0.4, 0.6, 0.2] },
    { at: [1.8, -1.6, -0.9], size: 0.55, spin: [-0.3, -0.8, 0.1] },
    { at: [2, 1.9, -1.8], size: 0.45, spin: [0.2, 0.5, -0.3] },
    { at: [-1.4, -2.3, -1.4], size: 0.4, spin: [0.6, -0.4, 0.2] },
]

export function FlyingProps({
    progress,
}: {
    progress: MotionValue<number>
}): ReactElement {
    const group = useRef<Group>(null)
    const amount = useRef(0)
    useFrame((_, delta) => {
        const pose = poseAt(progress.get())
        amount.current = MathUtils.damp(
            amount.current,
            1 - pose.explode,
            DAMPING,
            delta
        )
        const node = group.current
        if (!node) return
        node.position.x = pose.x
        node.position.y = pose.y
        node.children.forEach((child, index) => {
            const spread = 0.55 + 0.45 * amount.current
            const home = child.userData.home as undefined | Vec3
            if (!home) return
            child.position.set(
                home[0] * spread,
                home[1] * spread,
                home[2] - (1 - amount.current) * (2 + index)
            )
            child.visible = amount.current > 0.02
        })
    })
    return (
        <group ref={group}>
            {COINS.map(coin => (
                <Prop at={coin.at} key={coin.at.join()} spin={coin.spin}>
                    <Coin size={coin.size} />
                </Prop>
            ))}
            <Prop at={[-2.1, -1.1, -1]} spin={[0.2, -0.5, 0.15]}>
                <Bag />
            </Prop>
            <Prop at={[2.3, 0.2, -1.6]} spin={[0.3, 0.6, -0.2]}>
                <group scale={0.42}>
                    <BishyCard />
                </group>
            </Prop>
        </group>
    )
}

function Bag(): ReactElement {
    const bag = useModel(MODELS.bag, 1.2)
    return <primitive object={bag} />
}

function Coin({ size }: { size: number }): ReactElement {
    const coin = useModel(MODELS.coin, size, COIN_TINTS)
    return <primitive object={coin} />
}

function Prop({
    at,
    children,
    spin,
}: {
    at: Vec3
    children: ReactNode
    spin: Vec3
}): ReactElement {
    return (
        <group position={at} userData={{ home: at }}>
            <Float floatIntensity={0.6} rotationIntensity={0.8} speed={1.4}>
                <group rotation={spin}>{children}</group>
            </Float>
        </group>
    )
}
