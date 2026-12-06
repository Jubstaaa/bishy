import type { Control } from 'react-hook-form'
import type { UseFormSetValue } from 'react-hook-form'
import type { z } from 'zod'

import {
    employeeSmsTemplateGetSmsTemplatesWithParametersOptions,
    UserType,
} from '@bishy/api'
import { ModeTabs, TemplateFields, TextFormField } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'

import type { campaignSchema } from './campaign-schema'

import { MESSAGE_MODES, type MessageMode } from './message-modes'

type Values = z.infer<typeof campaignSchema>

export function CampaignSmsFields({
    control,
    setValue,
}: {
    control: Control<Values>
    setValue: UseFormSetValue<Values>
}) {
    const [mode, setMode] = useState<MessageMode>('template')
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
        <ModeTabs
            label={t('backoffice.campaigns.create.tabs')}
            onChange={next => {
                setMode(next)
                setValue('sms', { parameters: [], userType: UserType.CUSTOMER })
            }}
            options={MESSAGE_MODES}
            value={mode}>
            {mode === 'template' ? (
                <TemplateFields
                    control={control}
                    label={t('backoffice.campaigns.create.template')}
                    prefix="sms."
                    templates={templates}
                />
            ) : (
                <TextFormField
                    control={control}
                    label={t('backoffice.campaigns.create.smsContent')}
                    multiline
                    name="sms.content"
                />
            )}
        </ModeTabs>
    )
}
