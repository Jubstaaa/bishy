import { Link } from 'react-router'

import { t } from '@/copy'
import { navItems } from '@/shell/navItems'
import { Section } from '@/shell/Section'

const SHORTCUTS = new Set(['/cards', '/limits', '/transactions'])

export function QuickActions() {
    return (
        <Section title={t('customer.home.quickActions')}>
            <ul className="grid grid-cols-3 gap-3">
                {navItems
                    .filter(({ to }) => SHORTCUTS.has(to))
                    .map(({ icon, label, to }) => (
                        <li key={to}>
                            <Link
                                className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl bg-surface p-3 text-sm font-medium shadow-surface outline-none transition-colors hover:bg-default focus-visible:ring-2 focus-visible:ring-focus"
                                to={to}>
                                <span
                                    aria-hidden="true"
                                    className="text-accent">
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
