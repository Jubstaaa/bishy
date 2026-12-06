import { CampaignUsageAmountType, DiscountType } from '@bishy/api'
import {
    zEmployeeCreateCashbackModel,
    zEmployeeUpdateCashbackModel,
} from '@bishy/api/schemas'
import {
    DateTimeFormField,
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import type { CashbackValues } from '@/pages/cashbacks/cashback-values'

import { t } from '@/copy'
import { CashbackCreateFields } from '@/pages/cashbacks/cashback-create-fields'
import { USAGE_AMOUNT_TYPES } from '@/pages/cashbacks/cashback-options'

const THUMBNAIL_ASPECT = 1
const IMAGE_ASPECT = 4 / 3

const SCHEMAS = {
    create: zEmployeeCreateCashbackModel,
    edit: zEmployeeUpdateCashbackModel,
}

const LOCALIZED = [
    { label: t('backoffice.cashbacks.columns.title'), name: 'title' },
    {
        label: t('backoffice.cashbacks.columns.description'),
        multiline: true,
        name: 'description',
    },
    {
        label: t('backoffice.cashbacks.columns.termsOfUse'),
        multiline: true,
        name: 'termsOfUse',
    },
    {
        imageAspect: THUMBNAIL_ASPECT,
        imageUrlField: 'lightImageUrl',
        label: t('backoffice.cashbacks.columns.lightThumbnail'),
        name: 'lightThumbnail',
    },
    {
        imageAspect: THUMBNAIL_ASPECT,
        imageUrlField: 'darkImageUrl',
        label: t('backoffice.cashbacks.columns.darkThumbnail'),
        name: 'darkThumbnail',
    },
    {
        imageAspect: IMAGE_ASPECT,
        label: t('backoffice.cashbacks.columns.image'),
        name: 'image',
    },
]

export function CashbackForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } =
        useResourceForm<CashbackValues>({
            createDefaults: {
                campaignUsageAmountType: CampaignUsageAmountType.INDIVIDUAL,
                discountType: DiscountType.PERCENTAGE,
                localizations: DEFAULT_LOCALIZATIONS as never,
                sequence: 0,
            },
            mode,
            resource: 'cashbacks',
            schemas: SCHEMAS,
        })
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.cashbacks.${mode}.title`)}>
            {mode === 'create' ? (
                <CashbackCreateFields control={control} />
            ) : (
                <SelectFormField
                    control={control}
                    label={t('backoffice.cashbacks.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            )}
            <TextFormField
                control={control}
                label={t('backoffice.cashbacks.columns.discount')}
                name="discount"
                type="number"
            />
            <TextFormField
                control={control}
                label={t('backoffice.cashbacks.columns.profit')}
                name="profit"
                type="number"
            />
            <SelectFormField
                control={control}
                label={t('backoffice.cashbacks.columns.usageAmountType')}
                name="campaignUsageAmountType"
                options={USAGE_AMOUNT_TYPES}
            />
            <TextFormField
                control={control}
                label={t('backoffice.cashbacks.columns.sequence')}
                name="sequence"
                type="number"
            />
            <TextFormField
                control={control}
                label={t('backoffice.cashbacks.columns.veParaCashbackId')}
                name="veParaCashbackId"
            />
            <DateTimeFormField
                control={control}
                label={t('backoffice.cashbacks.columns.startDate')}
                name="startDate"
            />
            <DateTimeFormField
                control={control}
                label={t('backoffice.cashbacks.columns.endDate')}
                name="endDate"
            />
            <LocalizationFields control={control} fields={LOCALIZED} />
        </FormPage>
    )
}
