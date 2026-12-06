import {
    ConfirmDialog,
    DescriptionList,
    LinkButton,
    PageHeader,
    PasswordForm,
    ProfileAvatarForm,
    StatusBadge,
    useSignOut,
} from '@bishy/dashboard'
import { formatDateTime } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router'

import { t } from '@/copy'
import { CommunicationSettings } from '@/pages/profile/communication-settings'
import { profileQuery } from '@/profile-query'
import { useServices } from '@/services'
import { PageTitle } from '@/shell/page-title'

export function ProfilePage() {
    const { data: profile, isError } = useQuery(profileQuery())
    const signOut = useSignOut(useServices())
    const navigate = useNavigate()
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.profile.title')} />
            <PageHeader
                actions={<LogoutButton onConfirm={signOut} />}
                title={t('customer.profile.title')}
            />
            {isError ? (
                <p role="alert">{t('customer.profile.error')}</p>
            ) : profile ? (
                <>
                    <ProfileAvatarForm
                        imageUrl={profile.imageUrl}
                        name={`${profile.name} ${profile.surname}`}
                        profileQueryKey={profileQuery().queryKey}
                    />
                    <DescriptionList
                        items={[
                            {
                                label: t('customer.profile.details.phone'),
                                value: `${profile.dialCode} ${profile.phone}`,
                            },
                            {
                                label: t('customer.profile.details.email'),
                                value: (
                                    <span className="flex flex-wrap items-center gap-2">
                                        {profile.email}
                                        <StatusBadge
                                            tone={
                                                profile.isEmailVerified
                                                    ? 'success'
                                                    : 'warning'
                                            }>
                                            {t(
                                                profile.isEmailVerified
                                                    ? 'customer.profile.details.emailVerified'
                                                    : 'customer.profile.details.emailUnverified'
                                            )}
                                        </StatusBadge>
                                    </span>
                                ),
                            },
                            {
                                label: t(
                                    'customer.profile.details.accountCode'
                                ),
                                value: profile.accountCode,
                            },
                            {
                                label: t(
                                    'customer.profile.details.referenceCode'
                                ),
                                value: profile.referenceCode,
                            },
                            {
                                label: t('customer.profile.details.joined'),
                                value: formatDateTime(profile.createDate),
                            },
                        ]}
                    />
                </>
            ) : (
                <Skeleton aria-busy="true" className="h-40 w-full rounded-xl" />
            )}
            {profile && !profile.isEmailVerified ? (
                <LinkButton to="/profile/verify-email">
                    {t('customer.profile.verifyEmail')}
                </LinkButton>
            ) : null}
            <LinkButton to="/profile/account">
                {t('customer.account.hub.title')}
            </LinkButton>
            <CommunicationSettings />
            <LinkButton to="/faq">{t('customer.faq.title')}</LinkButton>
            <Button
                className="self-start"
                onClick={() => {
                    void navigate('/', { state: { tour: true } })
                }}
                type="button"
                variant="outline">
                {t('customer.tour.restart')}
            </Button>
            <PasswordForm kind="pin" />
        </div>
    )
}

function LogoutButton({ onConfirm }: { onConfirm: () => void }) {
    return (
        <ConfirmDialog
            confirmLabel={t('customer.profile.logout.confirm')}
            description={t('customer.profile.logout.description')}
            onConfirm={onConfirm}
            title={t('customer.profile.logout.title')}>
            <Button type="button" variant="outline">
                <LogOut data-icon="inline-start" />
                {t('dashboard.shell.logout')}
            </Button>
        </ConfirmDialog>
    )
}
