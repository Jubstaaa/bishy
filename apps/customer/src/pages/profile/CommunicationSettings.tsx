import {
    commonCommunicationSettingGetCommunicationSettingOptions,
    commonCommunicationSettingUpdateCommunicationSettingsMutation,
} from '@bishy/api'
import { notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Card, Toggle } from '@bishy/ui/kit'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { t } from '@/copy'

const CHANNELS = ['sms', 'email'] as const

export function CommunicationSettings() {
    const queryClient = useQueryClient()
    const options = commonCommunicationSettingGetCommunicationSettingOptions()
    const { data, isError } = useQuery(options)
    const update = useMutation({
        ...commonCommunicationSettingUpdateCommunicationSettingsMutation(),
        onError: (error: unknown) => {
            notify({
                message: apiErrorMessage(error),
                type: 'error',
            })
        },
        onSuccess: async () => {
            notify({
                message: t('customer.communication.saved'),
                type: 'success',
            })
            await queryClient.invalidateQueries({ queryKey: options.queryKey })
        },
    })
    return (
        <Card
            description={t('customer.communication.description')}
            title={t('customer.communication.title')}>
            {isError ? (
                <p role="alert">{t('customer.communication.error')}</p>
            ) : (
                CHANNELS.map(channel => (
                    <Toggle
                        isDisabled={!data || update.isPending}
                        isSelected={data?.[channel] ?? false}
                        key={channel}
                        label={t(`customer.communication.${channel}`)}
                        onChange={checked => {
                            if (data)
                                update.mutate({
                                    body: { ...data, [channel]: checked },
                                })
                        }}
                    />
                ))
            )}
        </Card>
    )
}
