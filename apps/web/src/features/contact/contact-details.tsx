import type { Locale } from '@bishy/i18n'
import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n/catalog'

import { SOCIAL_LINKS } from '@/site/navigation'

const MAP_URL = 'https://maps.app.goo.gl/7dei9fmyjD2nLHfN9'
const ROW =
    'group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.07]'
const ICON =
    'flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'
const SOCIAL_ICONS: Record<string, string> = {
    Facebook: 'icon-[fa6-brands--facebook-f]',
    Instagram: 'icon-[fa6-brands--instagram]',
    LinkedIn: 'icon-[fa6-brands--linkedin-in]',
    X: 'icon-[fa6-brands--x-twitter]',
    YouTube: 'icon-[fa6-brands--youtube]',
}

export function ContactDetails({ locale }: { locale: Locale }): ReactElement {
    const t = getTranslator(locale)
    const contacts = [
        {
            className: 'text-lg font-semibold',
            href: `tel:${t('contact.phoneNumber').replaceAll(' ', '')}`,
            icon: 'icon-[lucide--phone]',
            label: t('contact.phoneNumber'),
        },
        {
            className: 'text-lg font-semibold',
            href: `mailto:${t('contact.emailAddress')}`,
            icon: 'icon-[lucide--mail]',
            label: t('contact.emailAddress'),
        },
        {
            className: 'text-sm text-white/80',
            href: MAP_URL,
            icon: 'icon-[lucide--map-pin]',
            label: t('contact.address'),
        },
    ]
    return (
        <aside
            aria-labelledby="reach"
            className="relative isolate flex flex-col gap-8 overflow-hidden rounded-[2rem] bg-[#030a17] p-6 text-white md:p-10">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(40rem_30rem_at_100%_0%,--alpha(var(--color-brand)/35%),transparent)]"
            />
            <h2
                className="text-3xl font-semibold tracking-tight lg:text-4xl"
                id="reach">
                {t('contact.reach')}
            </h2>
            <address className="flex flex-col gap-3 not-italic">
                {contacts.map(contact => (
                    <a
                        className={ROW}
                        href={contact.href}
                        key={contact.href}
                        rel="noreferrer"
                        target="_blank">
                        <span aria-hidden className={ICON}>
                            <span className={`${contact.icon} size-5`} />
                        </span>
                        <span className={contact.className}>
                            {contact.label}
                        </span>
                    </a>
                ))}
            </address>
            <ul className="mt-auto flex flex-wrap gap-2">
                {SOCIAL_LINKS.map(item => (
                    <li key={item.name}>
                        <a
                            aria-label={item.name}
                            className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors hover:border-white/30 hover:bg-white/15"
                            href={item.href}
                            rel="noreferrer"
                            target="_blank">
                            <span
                                aria-hidden
                                className={`${SOCIAL_ICONS[item.name] ?? ''} size-4`}
                            />
                        </a>
                    </li>
                ))}
            </ul>
        </aside>
    )
}
