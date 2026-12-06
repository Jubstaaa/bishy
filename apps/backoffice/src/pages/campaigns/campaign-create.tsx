import type { EmployeeGetCustomerReportsViewModel } from '@bishy/api'
import type { BaseRecord, HttpError } from '@refinedev/core'
import type { Resolver } from 'react-hook-form'
import type { z } from 'zod'

import {
    CommunicationChannel,
    EntityPlatformType,
    NotificationType,
    UserType,
} from '@bishy/api'
import {
    DataTable,
    FormPage,
    PageHeader,
    SelectFormField,
    tableQuery,
    TextFormField,
    useDataTable,
} from '@bishy/dashboard'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from '@refinedev/react-hook-form'
import { useWatch } from 'react-hook-form'

import { t } from '@/copy'
import { useCustomerReportColumns } from '@/pages/reports/use-customer-report-columns'
import { resources } from '@/resources'

import { CAMPAIGN_CHANNELS, NOTIFICATION_CHANNEL } from './campaign-channels'
import { campaignFilter } from './campaign-filter'
import { CampaignNotificationFields } from './campaign-notification-fields'
import { campaignSchema } from './campaign-schema'
import { CampaignSmsFields } from './campaign-sms-fields'

type Values = z.infer<typeof campaignSchema>

const DEFAULTS: Partial<Values> = {
    channel: CommunicationChannel.SMS,
    notification: {
        parameters: [],
        platformType: EntityPlatformType.ALL,
        type: NotificationType.NONE,
        userType: UserType.CUSTOMER,
    },
    sms: { parameters: [], userType: UserType.CUSTOMER },
}

export function CampaignCreate() {
    const audience = useDataTable<EmployeeGetCustomerReportsViewModel>({
        columns: useCustomerReportColumns(),
        resource: 'customerReports',
    })
    const { control, handleSubmit, refineCore, setValue } = useForm<
        BaseRecord,
        HttpError,
        Values
    >({
        defaultValues: DEFAULTS as never,
        refineCoreProps: {
            action: 'create',
            redirect: 'show',
            resource: 'communicationCampaigns',
        },
        resolver: zodResolver(campaignSchema) as unknown as Resolver<Values>,
    })
    const channel = useWatch({ control, name: 'channel' })
    const filter = campaignFilter(
        tableQuery(resources.customerReports.list, audience.table)
    )
    return (
        <div className="flex flex-col gap-8">
            <PageHeader
                description={t('backoffice.campaigns.create.audienceHint')}
                title={t('backoffice.campaigns.create.title')}
            />
            <section className="flex flex-col gap-3">
                <h2 className="text-lg font-semibold">
                    {t('backoffice.campaigns.create.audience')}
                </h2>
                <DataTable
                    {...audience}
                    filtersCollapsed
                    label={t('backoffice.campaigns.create.audience')}
                />
            </section>
            <FormPage
                confirmation={{
                    confirmLabel: t('backoffice.campaigns.create.confirmLabel'),
                    description: t(
                        'backoffice.campaigns.create.confirmDescription',
                        { count: String(audience.total) }
                    ),
                    title: t('backoffice.campaigns.create.confirmTitle'),
                }}
                isLoading={false}
                isPending={refineCore.formLoading}
                onSubmit={handleSubmit(values =>
                    refineCore.onFinish({
                        ...withChannelMessage(values),
                        filter,
                    } as never)
                )}>
                <TextFormField
                    control={control}
                    label={t('backoffice.campaigns.create.titleField')}
                    name="title"
                />
                <TextFormField
                    control={control}
                    label={t('backoffice.campaigns.create.description')}
                    name="description"
                />
                <SelectFormField
                    control={control}
                    label={t('backoffice.campaigns.create.channel')}
                    name="channel"
                    options={CAMPAIGN_CHANNELS}
                />
                {channel === NOTIFICATION_CHANNEL ? (
                    <CampaignNotificationFields
                        control={control}
                        setValue={setValue}
                    />
                ) : (
                    <CampaignSmsFields control={control} setValue={setValue} />
                )}
            </FormPage>
        </div>
    )
}

function withChannelMessage({ notification, sms, ...campaign }: Values) {
    return {
        ...campaign,
        ...(campaign.channel === NOTIFICATION_CHANNEL
            ? { notification }
            : { sms }),
    }
}
