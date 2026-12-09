import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Image from 'next/image'

import { GRADIENT_TEXT, SECTION_TITLE } from '@/components/layout/surfaces'

const RINGS = ['inset-0', 'inset-[12%]', 'inset-[24%]'] as const

export function Security(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="security-title"
            className="container mx-auto grid items-center gap-14 px-4 md:px-8 lg:grid-cols-2">
            <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
                <h2 className={SECTION_TITLE} id="security-title">
                    <span className={GRADIENT_TEXT}>
                        {t('home.security.title')}
                    </span>
                </h2>
                <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                    {t('home.security.description')}
                </p>
            </div>
            <div
                aria-hidden="true"
                className="relative mx-auto aspect-square w-full max-w-md overflow-hidden">
                {RINGS.map(ring => (
                    <div
                        className={`absolute ${ring} rounded-full border border-glow/20`}
                        key={ring}
                    />
                ))}
                <div className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgb(56_189_248/0.35)_40deg,transparent_80deg)] [mask-image:radial-gradient(circle,black_68%,transparent_70%)] motion-reduce:animate-none" />
                <div className="absolute inset-[18%] rounded-full bg-brand/30 blur-3xl" />
                <div className="absolute inset-[22%] overflow-hidden rounded-full">
                    <div className="absolute inset-x-0 top-1/2 h-px animate-scan bg-gradient-to-r from-transparent via-glow to-transparent shadow-[0_0_20px_2px] shadow-glow motion-reduce:hidden" />
                </div>
                <Image
                    alt=""
                    className="absolute inset-[26%] size-[48%] object-contain brightness-[1.9] saturate-150 drop-shadow-[0_0_50px_rgba(0,140,255,0.7)]"
                    height={1000}
                    sizes="14rem"
                    src="/images/lock.png"
                    width={1000}
                />
            </div>
        </section>
    )
}
