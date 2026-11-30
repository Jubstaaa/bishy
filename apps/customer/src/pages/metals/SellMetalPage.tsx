import {
    customerTransferCancelPreciousMetalSellMutation,
    customerTransferCompletePreciousMetalSellMutation,
    customerTransferCreatePreciousMetalSellMutation,
    customerTransferUpdatePreciousMetalSellAmountMutation,
} from '@bishy/api'
import { useMutation } from '@tanstack/react-query'

import { MetalFlow } from '@/pages/metals/MetalFlow'

export function SellMetalPage() {
    const create = useMutation(
        customerTransferCreatePreciousMetalSellMutation()
    )
    const update = useMutation(
        customerTransferUpdatePreciousMetalSellAmountMutation()
    )
    const complete = useMutation(
        customerTransferCompletePreciousMetalSellMutation()
    )
    const cancel = useMutation(
        customerTransferCancelPreciousMetalSellMutation()
    )
    return (
        <MetalFlow
            operations={{
                cancel: token => cancel.mutateAsync({ query: { token } }),
                complete: token => complete.mutateAsync({ query: { token } }),
                create: ({ fiatAccountId, metalAccountId }) =>
                    create.mutateAsync({
                        query: {
                            preciousMetalAccountId: metalAccountId,
                            receiverAccountId: fiatAccountId,
                        },
                    }),
                update: (token, body) =>
                    update.mutateAsync({ body, query: { token } }),
            }}
            side="sell"
        />
    )
}
