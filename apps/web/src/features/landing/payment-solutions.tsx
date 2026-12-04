import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Link from 'next/link'

import { DarkPanel } from '@/components/layout/dark-panel'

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
    { color: 'text-brand', icon: 'icon-[ph--wallet-duotone]', key: 'wallet' },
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
        color: 'text-brand',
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

const CARD =
    'group relative flex h-full flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.07]'

export function PaymentSolutions(): ReactElement {
    const t = getTranslator()
    return (
        <DarkPanel labelledBy="solutions">
            <div className="container mx-auto flex flex-col items-center gap-12 px-2 py-14 md:px-12 lg:py-24">
                <h2
                    className="max-w-2xl text-center text-4xl font-semibold tracking-tight text-balance lg:text-6xl"
                    id="solutions">
                    {t('home.solutions.title')}
                </h2>
                <ul className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {SOLUTIONS.map(({ color, href, icon, key }) => {
                        const body = (
                            <>
                                <span className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                                    <span
                                        aria-hidden
                                        className={`${icon} ${color} size-6`}
                                    />
                                </span>
                                <h3 className="text-xl font-semibold">
                                    {t(`home.solutions.items.${key}.title`)}
                                </h3>
                                <p className="text-sm leading-relaxed text-white/65">
                                    {t(
                                        `home.solutions.items.${key}.description`
                                    )}
                                </p>
                                {href ? (
                                    <span
                                        aria-hidden
                                        className="icon-[lucide--arrow-up-right] absolute top-6 right-6 size-5 text-white/40 transition-colors group-hover:text-white"
                                    />
                                ) : null}
                            </>
                        )
                        return (
                            <li key={key}>
                                {href ? (
                                    <Link className={CARD} href={href}>
                                        {body}
                                    </Link>
                                ) : (
                                    <div className={CARD}>{body}</div>
                                )}
                            </li>
                        )
                    })}
                </ul>
            </div>
        </DarkPanel>
    )
}
