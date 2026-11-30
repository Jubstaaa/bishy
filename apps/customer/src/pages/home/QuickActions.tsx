import { HandCoins, Landmark, Send, Wallet } from 'lucide-react'
import { Link } from 'react-router'

import { t } from '@/copy'
import { navItems } from '@/shell/navItems'
import { Section } from '@/shell/Section'

const SHORTCUTS = new Set(['/cards', '/limits', '/transactions'])
const ICON_SIZE = 22

const actions = [
    {
        icon: <Send size={ICON_SIZE} />,
        label: t('customer.send.title'),
        to: '/send',
    },
    {
        icon: <HandCoins size={ICON_SIZE} />,
        label: t('customer.requests.title'),
        to: '/requests',
    },
    {
        icon: <Landmark size={ICON_SIZE} />,
        label: t('customer.deposit.title'),
        to: '/deposit',
    },
    {
        icon: <Wallet size={ICON_SIZE} />,
        label: t('customer.withdraw.title'),
        to: '/withdraw',
    },
    ...navItems.filter(({ to }) => SHORTCUTS.has(to)),
]

export function QuickActions() {
    return (
        <Section title={t('customer.home.quickActions')}>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {actions.map(({ icon, label, to }) => (
                    <li key={to}>
                        <Link
                            className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl bg-surface p-3 text-sm font-medium ring-1 ring-foreground/10 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                            to={to}>
                            <span aria-hidden="true" className="text-primary">
                                {icon}
                            </span>
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>
        </Section>
    )
}
