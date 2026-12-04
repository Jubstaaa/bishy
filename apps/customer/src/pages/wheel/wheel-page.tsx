import {
    customerFortuneWheelGetFortuneWheelsOptions,
    customerUserFortuneWheelSpinFortuneWheelMutation,
} from '@bishy/api'
import {
    formatNumber,
    notify,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { prefersReducedMotion } from '@/motion'
import { FortuneWheel } from '@/pages/wheel/fortune-wheel'
import { formatRemaining, useRemainingMs } from '@/pages/wheel/use-countdown'
import { WheelAgreements } from '@/pages/wheel/wheel-agreements'
import { rotationForResult } from '@/pages/wheel/wheel-geometry'
import { WheelHistory } from '@/pages/wheel/wheel-history'
import { wheelItemLabel } from '@/pages/wheel/wheel-item-label'
import { usePointAccount } from '@/points'
import { profileQuery } from '@/profile-query'
import { PageTitle } from '@/shell/page-title'

export function WheelPage() {
    const profile = useQuery(profileQuery())
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={t('customer.wheel.title')} />
            <PageHeader
                description={t('customer.wheel.description')}
                title={t('customer.wheel.title')}
            />
            {profile.isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void profile.refetch()
                    }}
                />
            ) : !profile.data ? (
                <Skeleton aria-busy="true" className="h-72 w-full" />
            ) : profile.data.isFortuneWheelAgreementAccepted ? (
                <>
                    <SpinSection spinDate={profile.data.fortuneWheelSpinDate} />
                    <WheelHistory />
                </>
            ) : (
                <WheelAgreements />
            )}
        </div>
    )
}

function SpinControl({
    onSpin,
    remainingMs,
    spinning,
}: {
    onSpin: () => void
    remainingMs: number
    spinning: boolean
}) {
    if (remainingMs > 0)
        return (
            <p className="font-medium text-foreground tabular-nums">
                {t('customer.wheel.countdown', {
                    time: formatRemaining(remainingMs),
                })}
            </p>
        )
    return (
        <Button disabled={spinning} onClick={onSpin} size="lg" type="button">
            {t(spinning ? 'customer.wheel.spinning' : 'customer.wheel.spin')}
        </Button>
    )
}

function SpinSection({ spinDate }: { spinDate: null | string | undefined }) {
    const queryClient = useQueryClient()
    const items = useQuery(customerFortuneWheelGetFortuneWheelsOptions())
    const { pointAccount } = usePointAccount()
    const remainingMs = useRemainingMs(spinDate)
    const [rotation, setRotation] = useState(0)
    const [spinning, setSpinning] = useState(false)
    const [earned, setEarned] = useState<string>()
    const spin = useMutation({
        ...customerUserFortuneWheelSpinFortuneWheelMutation(),
        onError: error => {
            setSpinning(false)
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
    })
    const wheelItems = items.data ?? []
    const settle = () => {
        setSpinning(false)
        void queryClient.invalidateQueries()
    }
    const startSpin = () => {
        setEarned(undefined)
        setSpinning(true)
        spin.mutate(
            {},
            {
                onSuccess: resultId => {
                    const index = wheelItems.findIndex(
                        ({ id }) => id === resultId
                    )
                    const won = wheelItems[index]
                    if (!won) {
                        settle()
                        return
                    }
                    setRotation(current =>
                        rotationForResult(current, index, wheelItems.length)
                    )
                    setEarned(
                        won.amount > 0
                            ? t('customer.wheel.earned', {
                                  point: formatNumber(won.amount),
                              })
                            : wheelItemLabel(won)
                    )
                    if (prefersReducedMotion()) settle()
                },
            }
        )
    }
    if (items.isError)
        return (
            <StateMessage
                isError
                onRetry={() => {
                    void items.refetch()
                }}
            />
        )
    if (items.isPending)
        return <Skeleton aria-busy="true" className="h-72 w-full" />
    return (
        <section className="flex flex-col items-center gap-4">
            <FortuneWheel
                animated={!prefersReducedMotion()}
                items={wheelItems}
                onSettled={settle}
                rotation={rotation}
            />
            <p
                aria-live="polite"
                className="text-xl font-semibold text-foreground"
                role="status">
                {spinning ? '' : earned}
            </p>
            {pointAccount ? (
                <p className="text-muted-foreground">
                    {t('customer.wheel.totalPoint', {
                        points: formatNumber(pointAccount.balance),
                    })}
                </p>
            ) : null}
            <SpinControl
                onSpin={startSpin}
                remainingMs={remainingMs}
                spinning={spinning}
            />
        </section>
    )
}
