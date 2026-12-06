import {
    brandUserGetUserProfileOptions,
    brandUserGetUserProfileQueryKey,
} from '@bishy/api'
import {
    DescriptionList,
    PageHeader,
    PasswordForm,
    ProfileAvatarForm,
} from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

import { CommunicationSettings } from './communication-settings'

export function ProfilePage() {
    const { data: profile, isError } = useQuery(
        brandUserGetUserProfileOptions()
    )
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageHeader title={t('merchant.profile.title')} />
            {isError ? <p role="alert">{t('dashboard.table.error')}</p> : null}
            {profile ? (
                <>
                    <DescriptionList
                        items={[
                            {
                                label: t('merchant.profile.details.name'),
                                value: `${profile.name} ${profile.surname}`,
                            },
                            {
                                label: t('merchant.profile.details.title'),
                                value: profile.title,
                            },
                            {
                                label: t('merchant.profile.details.email'),
                                value: profile.email,
                            },
                            {
                                label: t('merchant.profile.details.phone'),
                                value: `${profile.dialCode} ${profile.phone}`,
                            },
                        ]}
                    />
                    <DescriptionList
                        items={[
                            {
                                label: t('merchant.profile.manager.name'),
                                value: `${profile.employee.name} ${profile.employee.surname}`,
                            },
                            {
                                label: t('merchant.profile.manager.email'),
                                value: profile.employee.email,
                            },
                            {
                                label: t('merchant.profile.manager.phone'),
                                value: profile.employee.phone,
                            },
                        ]}
                    />
                    <ProfileAvatarForm
                        imageUrl={profile.imageUrl}
                        name={`${profile.name} ${profile.surname}`}
                        profileQueryKey={brandUserGetUserProfileQueryKey()}
                    />
                </>
            ) : isError ? null : (
                <Skeleton aria-busy="true" className="h-40 w-full rounded-xl" />
            )}
            <CommunicationSettings />
            <PasswordForm />
        </div>
    )
}
