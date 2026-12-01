import { PageHeader } from '@bishy/dashboard'

import { t } from '@/copy'
import { landingUrl } from '@/landing'
import { PageTitle } from '@/shell/PageTitle'

const AGREEMENTS = [
    ['terms', '/kullanim-sozlesmesi'],
    ['privacy', '/aydinlatma-metni'],
    ['kvkk', '/kvkk'],
    ['wheel', '/docs/cark-genel-kosullar'],
    ['market', '/docs/bishy-market-kullanim-kosullari'],
    ['points', '/docs/bishy-puanlar-ve-kazanma-sartlari'],
] as const

export function AgreementsPage() {
    return (
        <div className="flex max-w-md flex-col gap-6">
            <PageTitle title={t('customer.account.agreements.title')} />
            <PageHeader
                description={t('customer.account.agreements.description')}
                title={t('customer.account.agreements.title')}
            />
            <ul className="flex flex-col gap-3">
                {AGREEMENTS.map(([key, path]) => (
                    <li key={key}>
                        <a
                            className="rounded font-medium text-brand-secondary underline outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                            href={landingUrl(path)}
                            rel="noreferrer"
                            target="_blank">
                            {t(`customer.account.agreements.items.${key}`)}{' '}
                            <span className="text-sm text-tertiary">
                                {t('customer.account.agreements.opensInNewTab')}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
