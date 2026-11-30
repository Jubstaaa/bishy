import type { z } from 'zod'

import {
    zEmployeeCreateContractedBankAccountModel,
    zEmployeeUpdateContractedBankAccountModel,
} from '@bishy/api/schemas'
import {
    type FormMode,
    FormPage,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateContractedBankAccountModel> &
    z.infer<typeof zEmployeeUpdateContractedBankAccountModel>

const SCHEMAS = {
    create: zEmployeeCreateContractedBankAccountModel,
    edit: zEmployeeUpdateContractedBankAccountModel,
}

export function ContractedBankAccountForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {},
            mode,
            resource: 'contractedBankAccounts',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.contractedBankAccounts.${mode}.title`)}>
            {mode === 'create' ? (
                <></>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t(
                            'backoffice.contractedBankAccounts.columns.status'
                        )}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <TextFormField
                control={control}
                label={t(
                    'backoffice.contractedBankAccounts.columns.accountHolder'
                )}
                name="accountHolder"
            />
            <TextFormField
                control={control}
                label={t('backoffice.contractedBankAccounts.columns.iban')}
                name="iban"
            />
        </FormPage>
    )
}
