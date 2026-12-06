import { CurrencyType } from '@bishy/api'
import {
    zEmployeeCreateCurrencyModel,
    zEmployeeUpdateCurrencyModel,
} from '@bishy/api/schemas'
import {
    ColorListFormField,
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    ImageFormField,
    LocalizationFields,
    NumberListFormField,
    SelectFormField,
    SwitchFormField,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'
import { z } from 'zod'

import { t } from '@/copy'
import { CURRENCY_TYPES } from '@/enum-options'

const colours = z.array(z.number().int())
const overrides = {
    accountDarkGradientColors: colours,
    accountLightGradientColors: colours,
}

const SCHEMAS = {
    create: zEmployeeCreateCurrencyModel.extend(overrides),
    edit: zEmployeeUpdateCurrencyModel.extend(overrides),
}

type Values = z.infer<typeof SCHEMAS.create> & z.infer<typeof SCHEMAS.edit>

export function CurrencyForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                accountDarkGradientColors: [],
                accountGradientStops: [],
                accountImage: '',
                accountLightGradientColors: [],
                canCreateAccount: true,
                isSymbolOnRight: false,
                localizations: DEFAULT_LOCALIZATIONS as never,
                type: CurrencyType.FIAT,
            },
            mode,
            resource: 'currencies',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.currencies.${mode}.title`)}>
            <TextFormField
                control={control}
                label={t('backoffice.currencies.columns.code')}
                name="code"
            />
            {mode === 'create' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.currencies.columns.type')}
                    name="type"
                    options={CURRENCY_TYPES}
                />
            ) : null}
            <TextFormField
                control={control}
                label={t('backoffice.currencies.columns.pattern')}
                name="pattern"
            />
            <ImageFormField
                aspect={1}
                control={control}
                label={t('backoffice.currencies.columns.accountImage')}
                name="accountImage"
            />
            <SwitchFormField
                control={control}
                label={t('backoffice.currencies.columns.canCreateAccount')}
                name="canCreateAccount"
            />
            <SwitchFormField
                control={control}
                label={t('backoffice.currencies.columns.isSymbolOnRight')}
                name="isSymbolOnRight"
            />
            <NumberListFormField
                control={control}
                label={t('backoffice.currencies.columns.accountGradientStops')}
                name="accountGradientStops"
            />
            <ColorListFormField
                control={control}
                label={t(
                    'backoffice.currencies.columns.accountLightGradientColors'
                )}
                name="accountLightGradientColors"
            />
            <ColorListFormField
                control={control}
                label={t(
                    'backoffice.currencies.columns.accountDarkGradientColors'
                )}
                name="accountDarkGradientColors"
            />
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.currencies.columns.title'),
                        name: 'title',
                    },
                    {
                        label: t('backoffice.currencies.columns.accountTitle'),
                        name: 'accountTitle',
                    },
                    {
                        label: t('backoffice.currencies.columns.symbol'),
                        name: 'symbol',
                    },
                ]}
            />
        </FormPage>
    )
}
