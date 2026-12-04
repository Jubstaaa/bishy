import {
    commonCommunicationSettingGetCommunicationSettingOptions,
    commonCommunicationSettingUpdateCommunicationSettingsMutation,
} from '@bishy/api'
import { notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'
import { Toggle } from '@bishy/ui/kit'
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
        <Card>
            <CardHeader>
                <CardTitle>
                    <h2>{t('customer.communication.title')}</h2>
                </CardTitle>
                <CardDescription>
                    {t('customer.communication.description')}
                </CardDescription>
            </CardHeader>
            <CardContent>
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
            </CardContent>
        </Card>
    )
}
