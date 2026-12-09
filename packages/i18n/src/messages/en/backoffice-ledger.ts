import type { backofficeLedger as source } from '../tr/backoffice-ledger'
import type { Translated } from '../types'

export const backofficeLedger = {
    badges: {
        callRequests: 'New call request',
        feedbacks: 'Feedback awaiting reply',
    },
    transactions: {
        columns: {
            amount: 'Amount',
            date: 'Date',
            description: 'Description',
            fee: 'Fee',
            parties: 'Sender and receiver',
            receiver: 'Receiver',
            receiverBalance: 'Receiver balance',
            sender: 'Sender',
            senderBalance: 'Sender balance',
            status: 'Status',
            type: 'Transaction type',
        },
        filters: { search: 'Search', type: 'Transaction type' },
        show: { title: 'Transaction details' },
        title: 'Account transactions',
    },
    transactionTypes: {
        buy: 'Buy',
        cancel: 'Cancellation',
        cashback: 'Cashback',
        deposit: 'Deposit',
        fee: 'Fee',
        none: 'Other',
        payment: 'Payment',
        refund: 'Refund',
        reward: 'Reward',
        sell: 'Sell',
        transfer: 'Transfer',
        withdraw: 'Withdrawal',
    },
} as const satisfies Translated<typeof source>
