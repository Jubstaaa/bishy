import type { CustomerCard } from '@bishy/api'

import { ConfirmDialog, notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { Card, CardContent } from '@bishy/ui/components/card'
import { Field, FieldLabel } from '@bishy/ui/components/field'
import { Switch } from '@bishy/ui/components/switch'

import {
    useCardAuthSettings,
    useCardStatus,
    useReportLostOrStolen,
} from '@/cards'
import { t } from '@/copy'

type OptionsCard = Pick<
    CustomerCard,
    | 'id'
    | 'isActive'
    | 'isBlocked'
    | 'useContactlessPayment'
    | 'useOnlinePayment'
>

export function CardOptions({ card }: { card: OptionsCard }) {
    const status = useCardStatus()
    const settings = useCardAuthSettings()
    const report = useReportLostOrStolen()
    const busy = status.isPending || settings.isPending || report.isPending
    const failure = [status, settings, report].find(({ isError }) => isError)

    const toggle = (
        key: 'useContactlessPayment' | 'useOnlinePayment',
        value: boolean
    ) => {
        const current = {
            useContactlessPayment: card.useContactlessPayment,
            useOnlinePayment: card.useOnlinePayment,
        }
        settings.mutate({
            body: { ...current, [key]: value },
            path: { cardId: card.id },
        })
    }

    return (
        <Card>
            <CardContent className="flex flex-col gap-4">
                <h2 className="font-medium">
                    {t('customer.cards.options.title')}
                </h2>
                <OptionSwitch
                    checked={card.isActive}
                    disabled={busy || card.isBlocked}
                    label={t('customer.cards.options.active')}
                    onChange={value => {
                        status.mutate({
                            path: { cardId: card.id },
                            query: { status: value },
                        })
                    }}
                />
                <OptionSwitch
                    checked={card.useOnlinePayment}
                    disabled={busy || card.isBlocked}
                    label={t('customer.cards.details.online')}
                    onChange={value => {
                        toggle('useOnlinePayment', value)
                    }}
                />
                <OptionSwitch
                    checked={card.useContactlessPayment}
                    disabled={busy || card.isBlocked}
                    label={t('customer.cards.details.contactless')}
                    onChange={value => {
                        toggle('useContactlessPayment', value)
                    }}
                />
                {failure ? (
                    <p className="text-sm text-destructive" role="alert">
                        {apiErrorMessage(failure.error)}
                    </p>
                ) : null}
                {card.isBlocked ? null : (
                    <ConfirmDialog
                        confirmLabel={t('customer.cards.options.reportConfirm')}
                        description={t(
                            'customer.cards.options.reportDescription'
                        )}
                        onConfirm={() => {
                            report.mutate(
                                { path: { id: card.id } },
                                {
                                    onSuccess: () => {
                                        notify({
                                            message: t(
                                                'customer.cards.options.reported'
                                            ),
                                            type: 'success',
                                        })
                                    },
                                }
                            )
                        }}
                        title={t('customer.cards.options.reportTitle')}>
                        <Button
                            className="w-fit"
                            disabled={busy}
                            variant="outline">
                            {t('customer.cards.options.report')}
                        </Button>
                    </ConfirmDialog>
                )}
            </CardContent>
        </Card>
    )
}

function OptionSwitch({
    checked,
    disabled,
    label,
    onChange,
}: {
    checked: boolean
    disabled: boolean
    label: string
    onChange: (value: boolean) => void
}) {
    return (
        <Field orientation="horizontal">
            <Switch
                checked={checked}
                disabled={disabled}
                id={label}
                onCheckedChange={onChange}
            />
            <FieldLabel htmlFor={label}>{label}</FieldLabel>
        </Field>
    )
}
