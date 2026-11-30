import { formatAmount, LinkButton, PageHeader } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import { useQueryClient } from '@tanstack/react-query'
import { CircleCheck } from 'lucide-react'
import { useState } from 'react'

import type {
    FlowReview,
    FlowSession,
    MoneyFlowCopy,
    MoneyFlowProps,
} from '@/money/types'

import { t } from '@/copy'
import { AmountStep } from '@/money/AmountStep'
import { ReviewStep } from '@/money/ReviewStep'
import { useFlowExpiry } from '@/money/useFlowExpiry'
import { PageTitle } from '@/shell/PageTitle'

type Stage =
    | { kind: 'amount'; session: FlowSession }
    | { kind: 'done'; review: FlowReview }
    | { kind: 'review'; review: FlowReview }
    | { kind: 'start' }

export function MoneyFlow({
    cancel,
    complete,
    copy,
    onCompleted,
    renderAmountExtra,
    renderReviewExtra,
    renderStart,
    updateAmount,
    withNote = true,
}: MoneyFlowProps) {
    const [stage, setStage] = useState<Stage>({ kind: 'start' })
    const [error, setError] = useState<null | string>(null)
    const queryClient = useQueryClient()
    const restart = (token: string) => {
        void cancel(token).catch(() => undefined)
        setError(null)
        setStage({ kind: 'start' })
    }
    useFlowExpiry(
        stage.kind === 'amount' ? stage.session : activeReview(stage),
        token => {
            restart(token)
            setError(t('customer.money.expired'))
        }
    )
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={copy.title} />
            <PageHeader title={copy.title} />
            {error ? (
                <Alert variant="destructive">
                    <AlertDescription role="alert">{error}</AlertDescription>
                </Alert>
            ) : null}
            {stage.kind === 'start'
                ? renderStart(start => {
                      setError(null)
                      setStage(
                          'amount' in start
                              ? { kind: 'review', review: start }
                              : { kind: 'amount', session: start }
                      )
                  })
                : null}
            {stage.kind === 'amount' && updateAmount ? (
                <AmountStep
                    extra={renderAmountExtra?.()}
                    onBack={() => {
                        restart(stage.session.token)
                    }}
                    onSubmit={async values => {
                        try {
                            const review = await updateAmount(
                                stage.session.token,
                                values
                            )
                            setError(null)
                            setStage({ kind: 'review', review })
                        } catch (failure) {
                            setError(apiErrorMessage(failure))
                        }
                    }}
                    withNote={withNote}
                />
            ) : null}
            {stage.kind === 'review' ? (
                <ReviewStep
                    copy={copy}
                    onBack={() => {
                        restart(stage.review.token)
                    }}
                    onConfirm={async () => {
                        try {
                            const result = await complete(stage.review.token)
                            await queryClient.invalidateQueries()
                            setError(null)
                            if (onCompleted) onCompleted(result)
                            else
                                setStage({ kind: 'done', review: stage.review })
                        } catch (failure) {
                            setError(
                                apiErrorMessage(failure, { moneyFlow: true })
                            )
                        }
                    }}
                    review={stage.review}>
                    {renderReviewExtra?.(stage.review)}
                </ReviewStep>
            ) : null}
            {stage.kind === 'done' ? (
                <DoneStep copy={copy} review={stage.review} />
            ) : null}
        </div>
    )
}

function activeReview(stage: Stage) {
    return stage.kind === 'review' ? stage.review : undefined
}

function DoneStep({
    copy,
    review,
}: {
    copy: Pick<MoneyFlowCopy, 'done' | 'doneHint'>
    review: FlowReview
}) {
    return (
        <div className="flex flex-col items-center gap-3 py-6 text-center">
            <CircleCheck aria-hidden="true" className="size-12 text-success" />
            <p className="text-lg font-semibold" role="status">
                {copy.done}
            </p>
            <p className="text-muted-foreground">
                {formatAmount(review.total, review.currency)} · {review.label}
            </p>
            <p className="text-sm text-muted-foreground">{copy.doneHint}</p>
            <div className="mt-2 flex gap-3">
                <LinkButton to="/" variant="default">
                    {t('customer.money.done.home')}
                </LinkButton>
                <LinkButton to="/transactions">
                    {t('customer.money.done.transactions')}
                </LinkButton>
            </div>
        </div>
    )
}
