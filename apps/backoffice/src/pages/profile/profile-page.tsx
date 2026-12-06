import {
    employeeUserGetUserProfileOptions,
    employeeUserGetUserProfileQueryKey,
} from '@bishy/api'
import {
    DescriptionList,
    formatDateTime,
    PageHeader,
    PasswordForm,
    ProfileAvatarForm,
} from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

export function ProfilePage() {
    const { data: profile, isError } = useQuery(
        employeeUserGetUserProfileOptions()
    )
    return (
        <div
            aria-busy={!profile && !isError}
            className="flex max-w-3xl flex-col gap-6">
            <PageHeader title={t('backoffice.profile.title')} />
            {isError ? <p role="alert">{t('dashboard.table.error')}</p> : null}
            {profile ? (
                <>
                    <DescriptionList
                        items={[
                            {
                                label: t('backoffice.profile.details.name'),
                                value: `${profile.name} ${profile.surname}`,
                            },
                            {
                                label: t('backoffice.profile.details.email'),
                                value: profile.email,
                            },
                            {
                                label: t('backoffice.profile.details.phone'),
                                value: `${profile.dialCode} ${profile.phone}`,
                            },
                            {
                                label: t('backoffice.profile.details.since'),
                                value: formatDateTime(profile.createDate),
                            },
                        ]}
                    />
                    <ProfileAvatarForm
                        imageUrl={profile.imageUrl}
                        name={`${profile.name} ${profile.surname}`}
                        profileQueryKey={employeeUserGetUserProfileQueryKey()}
                    />
                </>
            ) : null}
            <PasswordForm />
        </div>
    )
}
