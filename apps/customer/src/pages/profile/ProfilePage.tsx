import {
    DescriptionList,
    LinkButton,
    PageHeader,
    PasswordForm,
    StatusBadge,
    useSignOut,
} from '@bishy/dashboard'
import { formatDateTime } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router'

import type { Services } from '@/services'

import { t } from '@/copy'
import { CommunicationSettings } from '@/pages/profile/CommunicationSettings'
import { profileQuery } from '@/profileQuery'
import { PageTitle } from '@/shell/PageTitle'

export function ProfilePage({ services }: { services: Services }) {
    const { data: profile, isError } = useQuery(profileQuery())
    const signOut = useSignOut(services)
    const navigate = useNavigate()
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.profile.title')} />
            <PageHeader
                actions={
                    <Button onClick={signOut} variant="outline">
                        <LogOut aria-hidden="true" />
                        {t('dashboard.shell.logout')}
                    </Button>
                }
                title={t('customer.profile.title')}
            />
            {isError ? (
                <p role="alert">{t('customer.profile.error')}</p>
            ) : profile ? (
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
                            label: t('customer.profile.details.accountCode'),
                            value: profile.accountCode,
                        },
                        {
                            label: t('customer.profile.details.referenceCode'),
                            value: profile.referenceCode,
                        },
                        {
                            label: t('customer.profile.details.joined'),
                            value: formatDateTime(profile.createDate),
                        },
                    ]}
                />
            ) : (
                <Skeleton aria-busy="true" className="h-40 w-full rounded-xl" />
            )}
            <CommunicationSettings />
            <LinkButton to="/faq">{t('customer.faq.title')}</LinkButton>
            <Button
                className="self-start"
                onClick={() => {
                    void navigate('/', { state: { tour: true } })
                }}
                variant="outline">
                {t('customer.tour.restart')}
            </Button>
            <PasswordForm kind="pin" />
        </div>
    )
}
