import type { ReactElement, ReactNode } from 'react'

import Image from 'next/image'
import Link from 'next/link'

import { card, primaryAction } from '@/components/styles'

export interface PosImage {
    alt: string
    height: number
    sizes?: string
    src: string
    width: number
}

export const accent = (chunks: ReactNode): ReactElement => (
    <span className="text-accent">{chunks}</span>
)

export const accentOnNewLine = (chunks: ReactNode): ReactElement => (
    <>
        <br /> {accent(chunks)}
    </>
)

export function Band({
    children,
    heading,
    icon,
    id,
    image,
    soft = false,
}: {
    children: ReactNode
    heading: ReactNode
    icon?: ReactNode
    id: string
    image?: PosImage
    soft?: boolean
}): ReactElement {
    return (
        <section aria-labelledby={id} className="py-6">
            <div
                className={`${card.base()} ${soft ? 'bg-surface-secondary' : ''} items-center gap-8 p-8 lg:flex-row lg:justify-between lg:p-12`}>
                <div className="flex flex-col gap-4">
                    {icon && (
                        <div className="bg-accent text-accent-foreground flex size-20 items-center justify-center rounded-full">
                            {icon}
                        </div>
                    )}
                    <h2
                        className="text-2xl leading-tight font-semibold tracking-tight lg:text-3xl"
                        id={id}>
                        {heading}
                    </h2>
                    {children}
                </div>
                {image && (
                    <Image
                        alt={image.alt}
                        className="h-auto max-h-80 w-auto rounded-2xl object-contain"
                        height={image.height}
                        sizes={image.sizes ?? '(min-width: 1024px) 30vw, 70vw'}
                        src={image.src}
                        width={image.width}
                    />
                )}
            </div>
        </section>
    )
}

export function PosHero({
    button,
    description,
    image,
    title,
}: {
    button: string
    description: string
    image: PosImage
    title: ReactNode
}): ReactElement {
    return (
        <section className="grid items-center gap-8 py-12 lg:grid-cols-2">
            <div className="flex flex-col items-start gap-6">
                <h1 className="text-4xl leading-tight font-bold lg:text-5xl">
                    {title}
                </h1>
                <p className="text-lg leading-normal font-medium">
                    {description}
                </p>
                <Link className={primaryAction} href="/vpos#form">
                    {button}
                </Link>
            </div>
            <Image
                alt={image.alt}
                className="mx-auto h-auto max-h-[480px] w-auto"
                height={image.height}
                priority
                sizes="(min-width: 1024px) 40vw, 80vw"
                src={image.src}
                width={image.width}
            />
        </section>
    )
}

export function SupportBand({
    description,
    id,
    image,
    subTitle,
    title,
}: {
    description: string
    id: string
    image: PosImage
    subTitle: ReactNode
    title: ReactNode
}): ReactElement {
    return (
        <Band heading={title} id={id} image={image} soft>
            <p className="leading-relaxed">{description}</p>
            <p className="font-bold tracking-wide">{subTitle}</p>
        </Band>
    )
}
