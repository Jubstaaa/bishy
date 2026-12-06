import type { z } from 'zod'

import {
    zEmployeeCreateBankModel,
    zEmployeeUpdateBankModel,
} from '@bishy/api/schemas'
import {
    type FormMode,
    FormPage,
    ImageFormField,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateBankModel> &
    z.infer<typeof zEmployeeUpdateBankModel>

const SCHEMAS = {
    create: zEmployeeCreateBankModel,
    edit: zEmployeeUpdateBankModel,
}

export function BankForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: { darkImage: '', lightImage: '' },
            mode,
            resource: 'banks',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.banks.${mode}.title`)}>
            {mode === 'create' ? (
                <></>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t('backoffice.banks.columns.status')}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <TextFormField
                control={control}
                label={t('backoffice.banks.columns.name')}
                name="name"
            />
            <TextFormField
                control={control}
                label={t('backoffice.banks.columns.code')}
                name="code"
            />
            <ImageFormField
                aspect={1}
                control={control}
                label={t('backoffice.banks.columns.lightImageUrl')}
                name="lightImage"
            />
            <ImageFormField
                aspect={1}
                control={control}
                label={t('backoffice.banks.columns.darkImageUrl')}
                name="darkImage"
            />
        </FormPage>
    )
}
