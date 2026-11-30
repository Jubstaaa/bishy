import { LinkButton, PageHeader } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'

import { t } from '@/copy'
import { landingUrl } from '@/landing'
import { PageTitle } from '@/shell/PageTitle'

const DELETE_ACCOUNT_PATH = '/tr/auth/delete-account'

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
                <Button asChild variant="outline">
                    <a
                        href={landingUrl(DELETE_ACCOUNT_PATH)}
                        rel="noreferrer"
                        target="_blank">
                        {t('customer.account.deleteAccount.title')}{' '}
                        {t('customer.account.agreements.opensInNewTab')}
                    </a>
                </Button>
                <p className="text-sm text-muted-foreground">
                    {t('customer.account.deleteAccount.description')}
                </p>
            </nav>
        </div>
    )
}
