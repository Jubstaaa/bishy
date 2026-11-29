import type { LucideIcon } from 'lucide-react'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import {
    ArrowLeftRight,
    CreditCard,
    Link2,
    MousePointerClick,
    Percent,
    ShieldCheck,
    Store,
    Users,
    Wallet,
} from 'lucide-react'
import Link from 'next/link'

import { card } from '@/components/styles'

interface Solution {
    color: string
    href?: string
    icon: LucideIcon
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
    { color: 'text-brand', icon: Wallet, key: 'wallet' },
    { color: 'text-solution-green', icon: ArrowLeftRight, key: 'transfer' },
    {
        color: 'text-solution-purple',
        href: '/pay-with-link',
        icon: Link2,
        key: 'link',
    },
    {
        color: 'text-solution-purple',
        href: '/vpos',
        icon: MousePointerClick,
        key: 'virtualPos',
    },
    {
        color: 'text-solution-pink',
        href: '/cashback',
        icon: Percent,
        key: 'cashback',
    },
    {
        color: 'text-solution-orange',
        href: '/vpos',
        icon: Store,
        key: 'physicalPos',
    },
    {
        color: 'text-brand',
        href: '/bishy-card',
        icon: CreditCard,
        key: 'virtualCard',
    },
    { color: 'text-solution-green', icon: ShieldCheck, key: 'safe' },
    { color: 'text-solution-purple', icon: Users, key: 'bulk' },
]

export function PaymentSolutions(): ReactElement {
    const t = getTranslator()
    return (
        <section aria-labelledby="solutions" className="py-12">
            <h2
                className="mb-10 text-center text-3xl font-medium lg:text-5xl"
                id="solutions">
                {t('home.solutions.title')}
            </h2>
            <ul className="grid gap-5 lg:grid-cols-3">
                {SOLUTIONS.map(({ color, href, icon: Icon, key }) => (
                    <li
                        className={`${card.base()} relative gap-3 p-5 pb-7`}
                        key={key}>
                        <Icon
                            aria-hidden
                            className={`size-7 ${color}`}
                            strokeWidth={1.75}
                        />
                        <h3 className="text-xl font-medium">
                            {href ? (
                                <Link
                                    className="after:absolute after:inset-0"
                                    href={href}>
                                    {t(`home.solutions.items.${key}.title`)}
                                </Link>
                            ) : (
                                t(`home.solutions.items.${key}.title`)
                            )}
                        </h3>
                        <p className="text-muted">
                            {t(`home.solutions.items.${key}.description`)}
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    )
}
