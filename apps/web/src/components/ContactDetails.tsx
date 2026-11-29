import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { Mail, MapPin, Phone } from 'lucide-react'

import { SocialLinks } from '@/components/SocialLinks'
import { card } from '@/components/styles'

const t = getTranslator()

const MAP_URL = 'https://maps.app.goo.gl/7dei9fmyjD2nLHfN9'

export function ContactDetails(): ReactElement {
    const items = [
        {
            href: `tel:${t('contact.phoneNumber').replaceAll(' ', '')}`,
            icon: Phone,
            label: t('contact.phone'),
            text: t('contact.phoneNumber'),
        },
        {
            href: `mailto:${t('contact.emailAddress')}`,
            icon: Mail,
            label: t('contact.email'),
            text: t('contact.emailAddress'),
        },
        {
            href: MAP_URL,
            icon: MapPin,
            label: t('contact.addressLabel'),
            text: t('contact.address'),
        },
    ]
    return (
        <section aria-labelledby="reach" className="mt-12">
            <h2 className="mb-6 text-2xl font-semibold" id="reach">
                {t('contact.reach')}
            </h2>
            <address className="not-italic">
                <ul className="space-y-4">
                    {items.map(({ href, icon: Icon, label, text }) => (
                        <li className={`${card.base()} p-5`} key={href}>
                            <a
                                aria-label={`${label}: ${text}`}
                                className="text-accent flex items-center gap-3 font-semibold underline"
                                href={href}>
                                <Icon aria-hidden className="size-6 shrink-0" />
                                <span>{text}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </address>
            <div className="mt-6">
                <SocialLinks />
            </div>
        </section>
    )
}
