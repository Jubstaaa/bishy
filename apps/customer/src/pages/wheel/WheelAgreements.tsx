import { customerUserFortuneWheelAcceptFortuneWheelAgreementMutation } from '@bishy/api'
import { notify } from '@bishy/dashboard'
import {
    AgreementCheckboxes,
    agreementsSchema,
    apiErrorMessage,
} from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { t } from '@/copy'

const AGREEMENTS = [
    { id: 'wheel', label: t('customer.wheel.agreements.wheel') },
    { id: 'market', label: t('customer.wheel.agreements.market') },
]

const schema = z.object({
    accepted: agreementsSchema(AGREEMENTS.map(({ id }) => id)),
})

export function WheelAgreements() {
    const queryClient = useQueryClient()
    const accept = useMutation({
        ...customerUserFortuneWheelAcceptFortuneWheelAgreementMutation(),
        onError: error => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: () => queryClient.invalidateQueries(),
    })
    const { control, handleSubmit } = useForm({
        defaultValues: { accepted: [] as string[] },
        resolver: zodResolver(schema),
    })
    return (
        <form
            className="flex max-w-xl flex-col gap-4"
            onSubmit={event => {
                void handleSubmit(() => {
                    accept.mutate({})
                })(event)
            }}>
            <h2 className="text-lg font-semibold text-foreground">
                {t('customer.wheel.agreements.title')}
            </h2>
            <p className="text-muted-foreground">
                {t('customer.wheel.agreements.description')}
            </p>
            <AgreementCheckboxes
                agreements={AGREEMENTS}
                control={control}
                name="accepted"
            />
            <Button disabled={accept.isPending} size="lg" type="submit">
                {t('customer.wheel.agreements.accept')}
            </Button>
        </form>
    )
}
