import type { customerInstruments as source } from '../tr/customer-instruments'
import type { Translated } from '../types'

export const customerInstruments = {
    bankAccounts: {
        add: 'Add bank account',
        addFromWithdraw: 'Add bank account',
        bankName: 'Bank',
        delete: {
            confirm: 'Delete account',
            description: 'Are you sure you want to delete this bank account?',
            title: 'Delete bank account?',
        },
        deleted: 'Bank account deleted.',
        empty: {
            description: 'Add a bank account to withdraw money.',
            title: 'No bank accounts yet',
        },
        form: {
            addTitle: 'Add bank account',
            editTitle: 'Edit bank account',
            iban: 'IBAN',
            name: 'Account name',
            nameInvalid: 'Account name must be at least 2 characters.',
            save: 'Save',
            tip: 'Add a bank account in your own name by entering its IBAN.',
        },
        menuDescription:
            'Withdraw your Bishy balance to your own bank accounts anytime.',
        notFound: 'Bank account not found.',
        saved: 'Bank account saved.',
        tip: 'Withdraw your Bishy balance to your own bank accounts anytime. Add new accounts or edit existing ones here.',
        title: 'My bank accounts',
    },
    bankCards: {
        add: 'Add debit/credit card',
        delete: {
            confirm: 'Delete card',
            description:
                'Are you sure you want to delete this debit/credit card?',
            title: 'Delete debit/credit card?',
        },
        deleted: 'Debit/credit card deleted.',
        empty: {
            description:
                'Add a debit or credit card in your name to top up your balance.',
            title: 'No debit or credit cards yet',
        },
        form: {
            addTitle: 'Add debit/credit card',
            editTip:
                'For your security, you can only change the card name. To update card details, delete the card and add it again.',
            editTitle: 'Edit debit/credit card',
            name: 'Card name',
            nameInvalid: 'Card name must be between 2 and 50 characters.',
            save: 'Save',
            tip: 'Add a debit/credit card in your name to top up your balance. Card details are sent directly when saved and aren’t stored on this device.',
        },
        menuDescription:
            'Top up your Bishy balance with your own debit or credit cards.',
        notFound: 'Card not found.',
        saved: 'Debit/credit card saved.',
        tip: 'Top up your Bishy balance from your own debit/credit cards anytime. For your security, only the last four digits of the card number are shown.',
        title: 'My debit/credit cards',
    },
    cardFields: {
        cvv: 'CVV',
        cvvInvalid: 'CVV must be 3 digits.',
        expiry: 'Expiry (MM/YY)',
        expiryInvalid: 'Enter a valid expiry date.',
        number: 'Card number',
    },
    cards: {
        actions: {
            activate: 'Activate your physical card',
            create: 'Create card',
        },
        activation: {
            submit: 'Activate',
            success: 'Your physical card has been activated.',
            tip: 'To activate your physical card, enter your card details completely and correctly. These details aren’t stored.',
            title: 'Activate your physical card',
        },
        blockedBanner:
            'This card was reported lost or stolen and can no longer be used.',
        create: {
            noAccount: 'You need a default account to create a card.',
            notAllowed: 'You can’t create a new card right now.',
            noTypes: 'No card types are available right now.',
            submit: 'Create card',
            success: 'Card created.',
            tip: 'Choose the type of card you want to create.',
            title: 'Create card',
            types: 'Card type',
        },
        details: {
            contactless: 'Contactless payments',
            holder: 'Cardholder',
            number: 'Card number',
            online: 'Online payments',
            status: 'Status',
            type: 'Card type',
            validThru: 'Valid thru',
        },
        empty: {
            description: 'Your card will appear here once it’s created.',
            title: 'No cards yet',
        },
        menuDescription:
            'View your cards, change their settings and apply for a new card.',
        notFound: 'Card not found.',
        options: {
            active: 'Card is enabled',
            failed: 'Couldn’t save the setting. Try again.',
            report: 'Report lost/stolen',
            reportConfirm: 'Report and block',
            reportDescription:
                'This can’t be undone. Your card will be blocked and can’t be used again. Are you sure you want to continue?',
            reported: 'Your lost/stolen report has been received.',
            reportTitle: 'Report lost/stolen',
            title: 'Card settings',
        },
        secretNote:
            'For your security, the full card number and security code aren’t shown here.',
        status: {
            active: 'Active',
            blocked: 'Blocked',
            inactive: 'Inactive',
        },
        title: 'My cards',
        type: { physical: 'Physical card', virtual: 'Virtual card' },
    },
} as const satisfies Translated<typeof source>
