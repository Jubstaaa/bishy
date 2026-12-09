'use client'

import type React from 'react'

import { cn } from 'cn'
import { motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'

interface DotPatternProps extends React.SVGProps<SVGSVGElement> {
    [key: string]: unknown
    className?: string
    cr?: number
    cx?: number
    cy?: number
    glow?: boolean
    height?: number
    width?: number
    x?: number
    y?: number
}

export function DotPattern({
    className,
    cr = 1,
    cx = 1,
    cy = 1,
    glow = false,
    height = 16,
    width = 16,
    x = 0,
    y = 0,
    ...props
}: DotPatternProps) {
    const id = useId()
    const containerRef = useRef<SVGSVGElement>(null)
    const [dimensions, setDimensions] = useState({ height: 0, width: 0 })

    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                const { height, width } =
                    containerRef.current.getBoundingClientRect()
                setDimensions({ height, width })
            }
        }

        updateDimensions()
        window.addEventListener('resize', updateDimensions)
        return () => window.removeEventListener('resize', updateDimensions)
    }, [])

    const dots = Array.from(
        {
            length:
                Math.ceil(dimensions.width / width) *
                Math.ceil(dimensions.height / height),
        },
        (_, i) => {
            const col = i % Math.ceil(dimensions.width / width)
            const row = Math.floor(i / Math.ceil(dimensions.width / width))
            return {
                x: col * width + cx + x,
                y: row * height + cy + y,
            }
        }
    )

    return (
        <svg
            aria-hidden="true"
            className={cn(
                'pointer-events-none absolute inset-0 h-full w-full text-neutral-400/80',
                className
            )}
            ref={containerRef}
            {...props}>
            <defs>
                <radialGradient id={`${id}-gradient`}>
                    <stop
                        offset="0%"
                        stopColor="currentColor"
                        stopOpacity="1"
                    />
                    <stop
                        offset="100%"
                        stopColor="currentColor"
                        stopOpacity="0"
                    />
                </radialGradient>
            </defs>
            {dots.map(dot => (
                <Dot
                    cx={dot.x}
                    cy={dot.y}
                    glow={glow}
                    gradientId={`${id}-gradient`}
                    key={`${dot.x}-${dot.y}`}
                    r={cr}
                />
            ))}
        </svg>
    )
}

function Dot({
    cx,
    cy,
    glow,
    gradientId,
    r,
}: {
    cx: number
    cy: number
    glow: boolean
    gradientId: string
    r: number
}) {
    const [timing] = useState(() => ({
        delay: Math.random() * 5,
        duration: Math.random() * 3 + 2,
    }))

    return (
        <motion.circle
            animate={
                glow
                    ? {
                          opacity: [0.4, 1, 0.4],
                          scale: [1, 1.5, 1],
                      }
                    : {}
            }
            cx={cx}
            cy={cy}
            fill={glow ? `url(#${gradientId})` : 'currentColor'}
            initial={glow ? { opacity: 0.4, scale: 1 } : {}}
            r={r}
            transition={
                glow
                    ? {
                          delay: timing.delay,
                          duration: timing.duration,
                          ease: 'easeInOut',
                          repeat: Infinity,
                          repeatType: 'reverse',
                      }
                    : {}
            }
        />
    )
}
