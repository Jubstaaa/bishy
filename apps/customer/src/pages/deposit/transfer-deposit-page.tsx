import { customerContractedBankAccountGetContractedBankAccountsforCustomerOptions } from '@bishy/api'
import { DescriptionList, PageHeader, StateMessage } from '@bishy/dashboard'
import { notify } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { Copy } from 'lucide-react'

import { t } from '@/copy'
import { PageTitle } from '@/shell/page-title'

export function TransferDepositPage() {
    const { data, isError, isPending, refetch } = useQuery(
        customerContractedBankAccountGetContractedBankAccountsforCustomerOptions()
    )
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.deposit.transferTitle')} />
            <PageHeader title={t('customer.deposit.transferTitle')} />
            <p className="text-muted-foreground">
                {t('customer.deposit.description')}
            </p>
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-40 w-full rounded-xl" />
            ) : (
                data.map(bank => (
                    <section
                        aria-label={bank.bankName}
                        className="flex flex-col gap-3"
                        key={bank.iban}>
                        <DescriptionList
                            items={[
                                {
                                    label: t('customer.deposit.bank'),
                                    value: bank.bankName,
                                },
                                {
                                    label: t('customer.deposit.holder'),
                                    value: bank.accountHolder,
                                },
                                {
                                    label: t('customer.deposit.iban'),
                                    value: bank.iban,
                                },
                                {
                                    label: t('customer.deposit.note'),
                                    value: bank.description,
                                },
                            ]}
                        />
                        <Button
                            className="self-start"
                            onClick={() => {
                                copyIban(bank.iban)
                            }}
                            type="button"
                            variant="outline">
                            <Copy data-icon="inline-start" />
                            {t('customer.deposit.copy', {
                                bank: bank.bankName,
                            })}
                        </Button>
                    </section>
                ))
            )}
        </div>
    )
}

function copyIban(iban: string) {
    void navigator.clipboard.writeText(iban).then(() => {
        notify({ message: t('customer.deposit.copied'), type: 'success' })
    })
}
