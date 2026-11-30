import {
    customerTransferCancelPreciousMetalBuyMutation,
    customerTransferCompletePreciousMetalBuyMutation,
    customerTransferCreatePreciousMetalBuyMutation,
    customerTransferUpdatePreciousMetalBuyAmountMutation,
} from '@bishy/api'
import { useMutation } from '@tanstack/react-query'

import { MetalFlow } from '@/pages/metals/MetalFlow'

export function BuyMetalPage() {
    const create = useMutation(customerTransferCreatePreciousMetalBuyMutation())
    const update = useMutation(
        customerTransferUpdatePreciousMetalBuyAmountMutation()
    )
    const complete = useMutation(
        customerTransferCompletePreciousMetalBuyMutation()
    )
    const cancel = useMutation(customerTransferCancelPreciousMetalBuyMutation())
    return (
        <MetalFlow
            operations={{
                cancel: token => cancel.mutateAsync({ query: { token } }),
                complete: token => complete.mutateAsync({ query: { token } }),
                create: ({ fiatAccountId, metalAccountId }) =>
                    create.mutateAsync({
                        query: {
                            preciousMetalAccountId: metalAccountId,
                            senderAccountId: fiatAccountId,
                        },
                    }),
                update: (token, body) =>
                    update.mutateAsync({ body, query: { token } }),
            }}
            side="buy"
        />
    )
}
