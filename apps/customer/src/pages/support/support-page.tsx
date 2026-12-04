import { customerFeedbackGetActiveFeedbackCountOptions } from '@bishy/api'
import { LinkButton, PageHeader } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { CallRequestButton } from '@/pages/support/call-request-button'
import { PageTitle } from '@/shell/page-title'

const PHONE_HREF = 'tel:+904442749'

export function SupportPage() {
    const { data: active = 0 } = useQuery(
        customerFeedbackGetActiveFeedbackCountOptions()
    )
    const contacts = [
        {
            href: PHONE_HREF,
            label: t('customer.support.contact.callCenter'),
            value: t('customer.support.phone'),
        },
        {
            href: `mailto:${t('customer.support.email')}`,
            label: t('customer.support.contact.email'),
            value: t('customer.support.email'),
        },
        {
            href: `https://${t('customer.support.website')}`,
            label: t('customer.support.contact.website'),
            value: t('customer.support.website'),
        },
    ]
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.support.title')} />
            <PageHeader
                description={t('customer.support.description')}
                title={t('customer.support.title')}
            />
            <ul className="flex flex-col divide-y divide-foreground/10 rounded-2xl bg-card ring-1 ring-border">
                {contacts.map(({ href, label, value }) => (
                    <li key={label}>
                        <a
                            className="flex flex-col gap-0.5 rounded-2xl p-4 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            href={href}>
                            <span className="text-sm text-muted-foreground">
                                {label}
                            </span>
                            <span className="font-medium">{value}</span>
                        </a>
                    </li>
                ))}
            </ul>
            {active > 0 ? (
                <p className="text-sm text-muted-foreground">
                    {t('customer.support.activeCount', {
                        count: String(active),
                    })}
                </p>
            ) : null}
            <div className="flex flex-wrap gap-2">
                <LinkButton to="/support/feedback/new" variant="default">
                    {t('customer.support.feedback')}
                </LinkButton>
                <LinkButton to="/support/feedback">
                    {t('customer.support.history')}
                </LinkButton>
                <CallRequestButton />
            </div>
        </div>
    )
}
