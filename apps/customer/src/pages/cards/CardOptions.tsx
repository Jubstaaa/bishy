import type { CustomerCard } from '@bishy/api'

import { ConfirmDialog, notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'
import { Toggle } from '@bishy/ui/kit'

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
            <CardHeader>
                <CardTitle>
                    <h2>{t('customer.cards.options.title')}</h2>
                </CardTitle>
            </CardHeader>
            <CardContent>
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
                    <p className="text-sm text-error-primary" role="alert">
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
                            type="button"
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
        <Toggle
            isDisabled={disabled}
            isSelected={checked}
            label={label}
            onChange={onChange}
        />
    )
}
