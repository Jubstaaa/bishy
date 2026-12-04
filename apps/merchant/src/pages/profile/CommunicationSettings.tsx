import { commonCommunicationSettingGetCommunicationSettingOptions } from '@bishy/api'
import { DescriptionList } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

export function CommunicationSettings() {
    const { data, isError } = useQuery(
        commonCommunicationSettingGetCommunicationSettingOptions()
    )
    const state = (on: boolean) =>
        on
            ? t('merchant.profile.communication.on')
            : t('merchant.profile.communication.off')
    return (
        <section
            aria-labelledby="communication-title"
            className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold" id="communication-title">
                {t('merchant.profile.communication.title')}
            </h2>
            <p className="text-sm text-muted-foreground">
                {t('merchant.profile.communication.description')}
            </p>
            {data ? (
                <DescriptionList
                    items={[
                        {
                            label: t('merchant.profile.communication.email'),
                            value: state(data.email),
                        },
                        {
                            label: t('merchant.profile.communication.sms'),
                            value: state(data.sms),
                        },
                    ]}
                />
            ) : isError ? (
                <p>{t('merchant.profile.communication.none')}</p>
            ) : null}
        </section>
    )
}
