import { LinkButton, PageHeader } from '@bishy/dashboard'

import { t } from '@/copy'
import { PageTitle } from '@/shell/page-title'

export function AccountPage() {
    return (
        <div className="flex max-w-md flex-col gap-6">
            <PageTitle title={t('customer.account.hub.title')} />
            <PageHeader title={t('customer.account.hub.title')} />
            <nav
                aria-label={t('customer.account.hub.title')}
                className="flex flex-col items-start gap-3">
                <LinkButton to="/profile/phone">
                    {t('customer.account.hub.changePhone')}
                </LinkButton>
                <LinkButton to="/profile/email">
                    {t('customer.account.hub.changeEmail')}
                </LinkButton>
                <LinkButton to="/profile/agreements">
                    {t('customer.account.agreements.title')}
                </LinkButton>
                <LinkButton to="/support/feedback/new">
                    {t('customer.account.deleteAccount.title')}
                </LinkButton>
                <p className="text-sm text-muted-foreground">
                    {t('customer.account.deleteAccount.description')}
                </p>
            </nav>
        </div>
    )
}
