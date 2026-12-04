import { brandUserGetUserProfileOptions } from '@bishy/api'
import { PageHeader } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

import { ContactCard } from './contact-card'

export function SupportPage() {
    const { data: profile, isError } = useQuery(
        brandUserGetUserProfileOptions()
    )
    return (
        <div className="flex flex-col gap-6">
            <PageHeader
                description={t('merchant.support.description')}
                title={t('merchant.support.title')}
            />
            {isError ? <p role="alert">{t('dashboard.table.error')}</p> : null}
            <div className="grid gap-6 md:grid-cols-2">
                {profile ? (
                    <ContactCard
                        email={profile.employee.email}
                        image={profile.employee.imageUrl}
                        name={`${profile.employee.name} ${profile.employee.surname}`}
                        phone={profile.employee.phone}
                        role={t('merchant.support.manager')}
                    />
                ) : null}
                <ContactCard
                    email={t('merchant.support.corporate.email')}
                    name={t('merchant.support.corporate.name')}
                    phone={t('merchant.support.corporate.phone')}
                    role={t('merchant.support.corporate.role')}
                />
            </div>
        </div>
    )
}
