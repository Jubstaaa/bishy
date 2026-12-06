import type { z } from 'zod'

import {
    zEmployeeCreateBankBinModel,
    zEmployeeUpdateBankBinModel,
} from '@bishy/api/schemas'
import {
    type FormMode,
    FormPage,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateBankBinModel> &
    z.infer<typeof zEmployeeUpdateBankBinModel>

const SCHEMAS = {
    create: zEmployeeCreateBankBinModel,
    edit: zEmployeeUpdateBankBinModel,
}

export function BankBinForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: { panLength: 16 },
            mode,
            nestedIds: { bankId: 'bank' },
            resource: 'bankBins',
            schemas: SCHEMAS,
        }
    )
    const { options: banksOptions } = useSelect({
        optionLabel: 'name',
        optionValue: 'id',
        pagination: { pageSize: 100 },
        resource: 'banks',
    })
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.bankBins.${mode}.title`)}>
            {mode === 'create' ? (
                <></>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t('backoffice.bankBins.columns.status')}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <SelectFormField
                control={control}
                label={t('backoffice.bankBins.columns.bank')}
                name="bankId"
                options={banksOptions}
            />
            <TextFormField
                control={control}
                label={t('backoffice.bankBins.columns.bin')}
                name="bin"
            />
            <TextFormField
                control={control}
                inputMode="numeric"
                label={t('backoffice.bankBins.columns.panLength')}
                name="panLength"
                type="number"
            />
        </FormPage>
    )
}
