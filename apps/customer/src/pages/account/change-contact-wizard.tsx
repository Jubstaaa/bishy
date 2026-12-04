import type { ReactNode } from 'react'

import { StatusAlert } from '@bishy/dashboard'
import { PageHeader, PendingButton } from '@bishy/dashboard'
import {
    AgreementCheckboxes,
    agreementsSchema,
    OtpStep,
    useWizard,
    WizardSteps,
} from '@bishy/dashboard/kit'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { t } from '@/copy'
import { PageTitle } from '@/shell/page-title'

const ACKNOWLEDGE = 'acknowledge'
const schema = z.object({ accepted: agreementsSchema([ACKNOWLEDGE]) })

export interface OtpChallenge {
    expireDate: string
    token: string
}

export function ChangeContactWizard({
    onDone,
    onVerify,
    otpDescription,
    renderValueStep,
    start,
    success,
    title,
    warning,
}: {
    onDone: () => void
    onVerify: (token: string, code: string) => Promise<unknown>
    otpDescription: (target: string) => string
    renderValueStep: (submit: (value: string) => Promise<void>) => ReactNode
    start: (value: string) => Promise<OtpChallenge>
    success: string
    title: string
    warning: string
}) {
    const wizard = useWizard(4)
    const [challenge, setChallenge] = useState<OtpChallenge>()
    const [target, setTarget] = useState('')
    return (
        <div className="flex max-w-md flex-col gap-6">
            <PageTitle title={title} />
            <PageHeader title={title} />
            <WizardSteps
                index={wizard.index}
                labels={[
                    t('customer.contactChange.steps.confirm'),
                    t('customer.contactChange.steps.value'),
                    t('customer.contactChange.steps.otp'),
                    t('customer.contactChange.steps.done'),
                ]}>
                {wizard.index === 0 ? (
                    <AcknowledgeStep onNext={wizard.next} warning={warning} />
                ) : null}
                {wizard.index === 1
                    ? renderValueStep(async value => {
                          setChallenge(await start(value))
                          setTarget(value)
                          wizard.next()
                      })
                    : null}
                {wizard.index === 2 && challenge ? (
                    <OtpStep
                        description={otpDescription(target)}
                        expireDate={challenge.expireDate}
                        onResend={async () => {
                            setChallenge(await start(target))
                        }}
                        onVerify={async code => {
                            await onVerify(challenge.token, code)
                            wizard.next()
                        }}
                    />
                ) : null}
                {wizard.index === 3 ? (
                    <div className="flex flex-col gap-4">
                        <StatusAlert tone="success">{success}</StatusAlert>
                        <PendingButton
                            className="self-start"
                            isPending={false}
                            onClick={onDone}
                            size="lg">
                            {t('customer.contactChange.continue')}
                        </PendingButton>
                    </div>
                ) : null}
            </WizardSteps>
        </div>
    )
}

function AcknowledgeStep({
    onNext,
    warning,
}: {
    onNext: () => void
    warning: string
}) {
    const { control, handleSubmit } = useForm({
        defaultValues: { accepted: [] as string[] },
        resolver: zodResolver(schema),
    })
    return (
        <form
            className="flex flex-col gap-4"
            noValidate
            onSubmit={event => {
                void handleSubmit(onNext)(event)
            }}>
            <StatusAlert tone="warning">
                {t('customer.contactChange.liability')} {warning}
            </StatusAlert>
            <AgreementCheckboxes
                agreements={[
                    {
                        id: ACKNOWLEDGE,
                        label: t('customer.contactChange.acknowledge'),
                    },
                ]}
                control={control}
                name="accepted"
            />
            <PendingButton
                className="self-start"
                isPending={false}
                size="lg"
                type="submit">
                {t('customer.contactChange.continue')}
            </PendingButton>
        </form>
    )
}
