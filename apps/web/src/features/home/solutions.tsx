import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

import { AuroraBackdrop } from '@/components/effects/aurora-backdrop'
import { SECTION_TITLE } from '@/components/layout/surfaces'

interface Solution {
    color: string
    href?: string
    icon: string
    key:
        | 'bulk'
        | 'cashback'
        | 'link'
        | 'physicalPos'
        | 'safe'
        | 'transfer'
        | 'virtualCard'
        | 'virtualPos'
        | 'wallet'
}

const SOLUTIONS: readonly Solution[] = [
    { color: 'text-glow', icon: 'icon-[ph--wallet-duotone]', key: 'wallet' },
    {
        color: 'text-solution-green',
        icon: 'icon-[ph--money-duotone]',
        key: 'transfer',
    },
    {
        color: 'text-solution-purple',
        href: '/pay-with-link',
        icon: 'icon-[ph--link-duotone]',
        key: 'link',
    },
    {
        color: 'text-solution-purple',
        href: '/vpos',
        icon: 'icon-[ph--mouse-fill]',
        key: 'virtualPos',
    },
    {
        color: 'text-solution-pink',
        href: '/cashback',
        icon: 'icon-[ph--money-wavy-fill]',
        key: 'cashback',
    },
    {
        color: 'text-solution-orange',
        href: '/vpos',
        icon: 'icon-[ph--handbag-fill]',
        key: 'physicalPos',
    },
    {
        color: 'text-glow',
        href: '/bishy-card',
        icon: 'icon-[ph--cardholder-fill]',
        key: 'virtualCard',
    },
    {
        color: 'text-solution-green',
        icon: 'icon-[ph--shield-check-duotone]',
        key: 'safe',
    },
    {
        color: 'text-solution-purple',
        icon: 'icon-[ph--users-three-fill]',
        key: 'bulk',
    },
]

const TILE =
    'group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-night/60 p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-glow/40 hover:bg-night/80'

export function Solutions(): ReactElement {
    const t = getTranslator()
    return (
        <section
            aria-labelledby="solutions"
            className="relative isolate overflow-hidden py-24 lg:py-32">
            <AuroraBackdrop />
            <div className="container mx-auto flex flex-col items-center gap-14 px-4 md:px-8">
                <h2 className={`${SECTION_TITLE} text-center`} id="solutions">
                    {t('home.solutions.title')}
                </h2>
                <ul className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {SOLUTIONS.map(({ color, href, icon, key }) => {
                        const body = (
                            <>
                                <span
                                    aria-hidden
                                    className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-glow/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                                />
                                <span className="relative flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[inset_0_0_20px_-6px] shadow-current">
                                    <span
                                        aria-hidden
                                        className={`${icon} size-6 ${color}`}
                                    />
                                </span>
                                <h3 className="relative flex items-center gap-2 text-lg font-semibold">
                                    {t(`home.solutions.items.${key}.title`)}
                                    {href ? (
                                        <span
                                            aria-hidden
                                            className="icon-[lucide--arrow-up-right] size-4 text-glow transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        />
                                    ) : null}
                                </h3>
                                <p className="relative text-sm leading-relaxed text-muted-foreground">
                                    {t(
                                        `home.solutions.items.${key}.description`
                                    )}
                                </p>
                            </>
                        )
                        return (
                            <li key={key}>
                                {href ? (
                                    <Link className={TILE} href={href}>
                                        {body}
                                    </Link>
                                ) : (
                                    <div className={TILE}>{body}</div>
                                )}
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}
