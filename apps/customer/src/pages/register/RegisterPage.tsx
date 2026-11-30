import { LinkButton, LOGIN_PATH } from '@bishy/dashboard'
import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
} from '@bishy/ui/components/card'
import { useState } from 'react'

import { t } from '@/copy'
import {
    type Contact,
    RegisterSteps,
    type Stage,
} from '@/pages/register/RegisterSteps'

export function RegisterPage() {
    const [stage, setStage] = useState<Stage>('phone')
    const [error, setError] = useState<string>()
    const [contact, setContact] = useState<Contact>({ dialCode: '', phone: '' })
    const run = async (action: () => Promise<unknown>, next: Stage) => {
        setError(undefined)
        try {
            await action()
            setStage(next)
        } catch (failure) {
            setError(messageOf(failure))
        }
    }
    return (
        <main className="grid min-h-dvh place-items-center bg-muted/40 p-4 text-foreground">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <p className="text-center text-lg font-semibold">
                    {t('customer.appName')}
                </p>
                <Card>
                    <CardHeader>
                        <h1 className="text-xl leading-snug font-semibold">
                            {t(`customer.register.${stage}.title`)}
                        </h1>
                        <CardDescription>
                            {t(`customer.register.${stage}.hint`)}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        {error ? (
                            <Alert variant="destructive">
                                <AlertDescription role="alert">
                                    {error}
                                </AlertDescription>
                            </Alert>
                        ) : null}
                        <RegisterSteps
                            contact={contact}
                            onBack={() => {
                                setError(undefined)
                                setStage('phone')
                            }}
                            onContact={setContact}
                            run={run}
                            stage={stage}
                        />
                        <LinkButton to={LOGIN_PATH}>
                            {t('customer.register.toLogin')}
                        </LinkButton>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}

function messageOf(error: unknown): string {
    return error instanceof Error ? error.message : t('customer.money.error')
}
