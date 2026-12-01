import { LinkButton, PageHeader } from '@bishy/dashboard'
import { AlertCircle, CheckCircle } from '@untitledui/icons'
import { useSearchParams } from 'react-router'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

export function DepositResultPage() {
    const [params] = useSearchParams()
    const outcome = params.has('ok') ? 'ok' : params.has('fail') ? 'fail' : null
    const title = t('customer.deposit.card.title')
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={title} />
            <PageHeader title={title} />
            {outcome ? (
                <Outcome outcome={outcome} />
            ) : (
                <p role="alert">{t('customer.deposit.result.unknown')}</p>
            )}
        </div>
    )
}

function Outcome({ outcome }: { outcome: 'fail' | 'ok' }) {
    const Icon = outcome === 'ok' ? CheckCircle : AlertCircle
    return (
        <div className="flex flex-col items-center gap-3 py-6 text-center">
            <Icon
                aria-hidden="true"
                className={
                    outcome === 'ok'
                        ? 'size-12 text-success-primary'
                        : 'size-12 text-error-primary'
                }
            />
            <p className="text-lg font-semibold text-ui-primary" role="status">
                {t(`customer.deposit.result.${outcome}.title`)}
            </p>
            <p className="text-tertiary">
                {t(`customer.deposit.result.${outcome}.description`)}
            </p>
            <div className="mt-2 flex gap-3">
                {outcome === 'fail' ? (
                    <LinkButton to="/deposit/card" variant="default">
                        {t('customer.deposit.result.retry')}
                    </LinkButton>
                ) : null}
                <LinkButton to="/">{t('customer.money.done.home')}</LinkButton>
                <LinkButton to="/transactions">
                    {t('customer.money.done.transactions')}
                </LinkButton>
            </div>
        </div>
    )
}
