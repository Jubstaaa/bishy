import {
    customerTransferCancelPreciousMetalBuyMutation,
    customerTransferCompletePreciousMetalBuyMutation,
    customerTransferCreatePreciousMetalBuyMutation,
    customerTransferUpdatePreciousMetalBuyAmountMutation,
} from '@bishy/api'
import { useMutation } from '@tanstack/react-query'

import { MetalFlow } from '@/pages/metals/metal-flow'

export function BuyMetalPage() {
    const create = useMutation({
        ...customerTransferCreatePreciousMetalBuyMutation(),
        meta: { silent: true },
    })
    const update = useMutation({
        ...customerTransferUpdatePreciousMetalBuyAmountMutation(),
        meta: { silent: true },
    })
    const complete = useMutation({
        ...customerTransferCompletePreciousMetalBuyMutation(),
        meta: { silent: true },
    })
    const cancel = useMutation({
        ...customerTransferCancelPreciousMetalBuyMutation(),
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
