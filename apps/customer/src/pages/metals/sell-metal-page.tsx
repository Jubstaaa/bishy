import {
    customerTransferCancelPreciousMetalSellMutation,
    customerTransferCompletePreciousMetalSellMutation,
    customerTransferCreatePreciousMetalSellMutation,
    customerTransferUpdatePreciousMetalSellAmountMutation,
} from '@bishy/api'
import { useMutation } from '@tanstack/react-query'

import { MetalFlow } from '@/pages/metals/metal-flow'

export function SellMetalPage() {
    const create = useMutation({
        ...customerTransferCreatePreciousMetalSellMutation(),
        meta: { silent: true },
    })
    const update = useMutation({
        ...customerTransferUpdatePreciousMetalSellAmountMutation(),
        meta: { silent: true },
    })
    const complete = useMutation({
        ...customerTransferCompletePreciousMetalSellMutation(),
        meta: { silent: true },
    })
    const cancel = useMutation({
        ...customerTransferCancelPreciousMetalSellMutation(),
        meta: { silent: true },
    })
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
