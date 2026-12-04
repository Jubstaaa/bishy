import { customerVerificationAddressVerificationCustomerVerificationsAddressMutation } from '@bishy/api'
import { notify, PageHeader, PendingButton } from '@bishy/dashboard'
import { TextFormField } from '@bishy/dashboard'
import { apiErrorMessage, TcknField, tcknSchema } from '@bishy/dashboard/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { t } from '@/copy'
import { profileQuery } from '@/profile-query'
import { PageTitle } from '@/shell/page-title'

const SERIAL_LENGTH = 9
const schema = z.object({
    identityNumber: tcknSchema,
    serialNumber: z
        .string()
        .regex(
            new RegExp(`^[a-z0-9]{${SERIAL_LENGTH}}$`, 'i'),
            t('customer.gates.address.serialNumberInvalid')
        ),
})

export function VerifyAddressPage() {
    const queryClient = useQueryClient()
    const { mutateAsync } = useMutation({
        ...customerVerificationAddressVerificationCustomerVerificationsAddressMutation(),
        meta: { silent: true },
    })
    const { control, formState, handleSubmit } = useForm({
        defaultValues: { identityNumber: '', serialNumber: '' },
        resolver: zodResolver(schema),
    })
    return (
        <main className="mx-auto flex max-w-md flex-col gap-6 p-4">
            <PageTitle title={t('customer.gates.addressTitle')} />
            <PageHeader
                description={t('customer.gates.address.description')}
                title={t('customer.gates.addressTitle')}
            />
            <form
                className="flex flex-col gap-4"
                noValidate
                onSubmit={event => {
                    void handleSubmit(async body => {
                        try {
                            await mutateAsync({ body })
                            notify({
                                message: t('customer.gates.address.success'),
                                type: 'success',
                            })
                            await queryClient.invalidateQueries(profileQuery())
                        } catch (error) {
                            notify({
                                message: apiErrorMessage(error),
                                type: 'error',
                            })
                        }
                    })(event)
                }}>
                <TcknField
                    control={control}
                    label={t('customer.gates.address.identityNumber')}
                    name="identityNumber"
                />
                <TextFormField
                    autoComplete="off"
                    control={control}
                    label={t('customer.gates.address.serialNumber')}
                    maxLength={SERIAL_LENGTH}
                    name="serialNumber"
                    normalize={text => text.toUpperCase()}
                />
                <PendingButton
                    className="self-start"
                    isPending={formState.isSubmitting}
                    size="lg"
                    type="submit">
                    {t('customer.gates.address.submit')}
                </PendingButton>
            </form>
        </main>
    )
}
