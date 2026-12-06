import type { z } from 'zod'

import {
    employeeSmsTemplateGetSmsTemplatesWithParametersOptions,
    UserType,
} from '@bishy/api'
import {
    FormPage,
    ModeTabs,
    TemplateFields,
    TextFormField,
} from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { useCustomer } from '@/pages/customers/use-customer'
import { useCustomerCreateForm } from '@/pages/customers/use-customer-create-form'
import { smsSchema } from '@/pages/messaging/message-schemas'

type Mode = 'manual' | 'template'
type Values = z.infer<typeof smsSchema>

const MODES: { label: string; value: Mode }[] = [
    { label: t('backoffice.messaging.tabs.template'), value: 'template' },
    { label: t('backoffice.messaging.tabs.manual'), value: 'manual' },
]

export function SmsCreate() {
    const { id, userId } = useCustomer()
    const [mode, setMode] = useState<Mode>('template')
    const { control, isPending, onSubmit, setValue } =
        useCustomerCreateForm<Values>({
            defaultValues: {
                parameters: [],
                userId,
                userType: UserType.CUSTOMER,
            },
            resource: 'customerSms',
            schema: smsSchema,
            tab: `/customers/show/${id}/sms`,
        })
    const { data } = useQuery(
        employeeSmsTemplateGetSmsTemplatesWithParametersOptions({
            query: { PageSize: 100, Status: 0, UserType: 0 },
        })
    )
    const templates = (data?.items ?? []).map(template => ({
        id: template.id,
        label: template.content,
        parameters: template.parameters,
    }))
    return (
        <FormPage
            confirmation={{
                confirmLabel: t('backoffice.messaging.sms.confirmLabel'),
                description: t('backoffice.messaging.sms.confirmDescription'),
                title: t('backoffice.messaging.sms.confirmTitle'),
            }}
            isLoading={false}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t('backoffice.messaging.sms.title')}>
            <ModeTabs
                label={t('backoffice.messaging.sms.title')}
                onChange={next => {
                    setMode(next)
                    setValue('templateId', undefined)
                    setValue('parameters', [])
                    setValue('content', undefined)
                }}
                options={MODES}
                value={mode}>
                {mode === 'template' ? (
                    <TemplateFields
                        control={control}
                        label={t('backoffice.messaging.template')}
                        templates={templates}
                    />
                ) : (
                    <TextFormField
                        control={control}
                        label={t('backoffice.messaging.sms.content')}
                        multiline
                        name="content"
                    />
                )}
            </ModeTabs>
        </FormPage>
    )
}
