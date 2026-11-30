import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import { Button } from '@bishy/ui/components/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useCountdown } from 'usehooks-ts'
import { z } from 'zod'

import { PendingButton } from '../components/PendingButton'
import { t } from '../copy'
import { apiErrorMessage } from './apiErrorMessage'
import { OtpField } from './kitFields'
import { otpSchema } from './kitSchemas'

const RESEND_SECONDS = 60
const MS_PER_SECOND = 1000

const schema = z.object({ code: otpSchema })

export function OtpStep({
    description,
    expireDate,
    onResend,
    onVerify,
}: {
    description?: string
    expireDate?: string
    onResend: () => Promise<unknown>
    onVerify: (code: string) => Promise<unknown>
}) {
    const [error, setError] = useState<string>()
    const [seconds, { resetCountdown, startCountdown }] = useCountdown({
        countStart: secondsUntil(expireDate),
        intervalMs: MS_PER_SECOND,
    })
    useEffect(() => {
        startCountdown()
    }, [startCountdown])
    const { control, formState, handleSubmit, reset } = useForm({
        defaultValues: { code: '' },
        resolver: zodResolver(schema),
    })
    const resend = async () => {
        setError(undefined)
        try {
            await onResend()
            reset()
            resetCountdown()
            startCountdown()
        } catch (failure) {
            setError(apiErrorMessage(failure))
        }
    }
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(async ({ code }) => {
                    setError(undefined)
                    try {
                        await onVerify(code)
                    } catch (failure) {
                        setError(apiErrorMessage(failure))
                    }
                })(event)
            }}>
            {description ? (
                <p className="text-sm text-muted-foreground">{description}</p>
            ) : null}
            {error ? (
                <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            ) : null}
            {expireDate && seconds === 0 ? (
                <Alert>
                    <AlertDescription>
                        {t('dashboard.kit.otp.expired')}
                    </AlertDescription>
                </Alert>
            ) : null}
            <OtpField control={control} name="code" />
            <div className="flex flex-wrap gap-2">
                <PendingButton isPending={formState.isSubmitting} type="submit">
                    {t('dashboard.kit.otp.verify')}
                </PendingButton>
                <Button
                    disabled={seconds > 0}
                    onClick={() => {
                        void resend()
                    }}
                    type="button"
                    variant="ghost">
                    {seconds > 0
                        ? t('dashboard.kit.otp.resendIn', {
                              seconds: String(seconds),
                          })
                        : t('dashboard.kit.otp.resend')}
                </Button>
            </div>
        </form>
    )
}

function secondsUntil(expireDate: string | undefined): number {
    if (!expireDate) return RESEND_SECONDS
    const remaining = Math.ceil(
        (Date.parse(expireDate) - Date.now()) / MS_PER_SECOND
    )
    return Math.max(0, Math.min(remaining, RESEND_SECONDS))
}
