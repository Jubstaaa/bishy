import {
    commonCommunicationSettingGetCommunicationSettingOptions,
    commonCommunicationSettingUpdateCommunicationSettingsMutation,
} from '@bishy/api'
import { notify } from '@bishy/dashboard'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'
import { Field, FieldLabel } from '@bishy/ui/components/field'
import { Switch } from '@bishy/ui/components/switch'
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
                message:
                    error instanceof Error
                        ? error.message
                        : t('customer.communication.error'),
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
                <CardTitle>{t('customer.communication.title')}</CardTitle>
                <CardDescription>
                    {t('customer.communication.description')}
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                {isError ? (
                    <p role="alert">{t('customer.communication.error')}</p>
                ) : (
                    CHANNELS.map(channel => (
                        <Field key={channel} orientation="horizontal">
                            <Switch
                                checked={data?.[channel] ?? false}
                                disabled={!data || update.isPending}
                                id={`communication-${channel}`}
                                onCheckedChange={checked => {
                                    if (data)
                                        update.mutate({
                                            body: {
                                                ...data,
                                                [channel]: checked,
                                            },
                                        })
                                }}
                            />
                            <FieldLabel htmlFor={`communication-${channel}`}>
                                {t(`customer.communication.${channel}`)}
                            </FieldLabel>
                        </Field>
                    ))
                )}
            </CardContent>
        </Card>
    )
}
