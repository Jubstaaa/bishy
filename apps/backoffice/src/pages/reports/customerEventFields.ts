import { formatDateTime, formatNumber } from '@bishy/dashboard'
import { z } from 'zod'

import { t } from '@/copy'
import { TRANSACTION_TYPES } from '@/enumOptions'

interface Field {
    format?: Format
    key: string
    label: string
}

type Format = 'channel' | 'delivery' | 'money' | 'transactionType'

const entityDataSchema = z.record(z.string(), z.unknown())

const field = (key: string, label: string, format?: Format): Field =>
    format ? { format, key, label } : { key, label }

const NAME_KEYS = [
    'senderName',
    'receiverName',
    'requestedCustomerName',
    'referenceName',
    'name',
]
const SURNAME_KEYS = ['requestedCustomerSurname', 'referenceSurname', 'surname']

const OPTION_LABELS: Record<Exclude<Format, 'money'>, string[]> = {
    channel: [
        t('backoffice.transactionChannels.none'),
        t('backoffice.transactionChannels.wireTransfer'),
        t('backoffice.transactionChannels.virtualPos'),
        t('backoffice.transactionChannels.atm'),
        t('backoffice.transactionChannels.mobile'),
        t('backoffice.transactionChannels.card'),
        t('backoffice.transactionChannels.system'),
    ],
    delivery: [
        t('backoffice.deliveryStatuses.none'),
        t('backoffice.deliveryStatuses.created'),
        t('backoffice.deliveryStatuses.processing'),
        t('backoffice.deliveryStatuses.dispatched'),
        t('backoffice.deliveryStatuses.inTransit'),
        t('backoffice.deliveryStatuses.outForDelivery'),
        t('backoffice.deliveryStatuses.delivered'),
        t('backoffice.deliveryStatuses.failedDelivery'),
        t('backoffice.deliveryStatuses.returned'),
        t('backoffice.deliveryStatuses.cancelled'),
    ],
    transactionType: TRANSACTION_TYPES.map(option => option.label),
}

const identity = [
    field(
        'accountCode',
        t('backoffice.customerEventReports.fields.accountCode')
    ),
    field('name', t('backoffice.customerEventReports.fields.name')),
    field('surname', t('backoffice.customerEventReports.fields.surname')),
]

const FIELDS_BY_TYPE: Record<number, Field[]> = {
    1: [
        field('number', t('backoffice.customerEventReports.fields.number')),
        field(
            'veParaTransactionId',
            t('backoffice.customerEventReports.fields.transactionId')
        ),
        field(
            'senderAccountCode',
            t('backoffice.customerEventReports.fields.senderAccountCode')
        ),
        field(
            'senderName',
            t('backoffice.customerEventReports.fields.senderName')
        ),
        field(
            'receiverAccountCode',
            t('backoffice.customerEventReports.fields.receiverAccountCode')
        ),
        field(
            'receiverName',
            t('backoffice.customerEventReports.fields.receiverName')
        ),
        field(
            'amount',
            t('backoffice.customerEventReports.fields.amount'),
            'money'
        ),
        field(
            'senderBalance',
            t('backoffice.customerEventReports.fields.senderBalance'),
            'money'
        ),
        field(
            'receiverBalance',
            t('backoffice.customerEventReports.fields.receiverBalance'),
            'money'
        ),
        field('fee', t('backoffice.customerEventReports.fields.fee'), 'money'),
        field(
            'type',
            t('backoffice.customerEventReports.fields.type'),
            'transactionType'
        ),
        field(
            'channelType',
            t('backoffice.customerEventReports.fields.channelType'),
            'channel'
        ),
        field(
            'description',
            t('backoffice.customerEventReports.fields.description')
        ),
    ],
    2: [
        field(
            'requestedCustomerAccountCode',
            t(
                'backoffice.customerEventReports.fields.requestedCustomerAccountCode'
            )
        ),
        field(
            'requestedCustomerName',
            t('backoffice.customerEventReports.fields.requestedCustomerName')
        ),
        field(
            'requestedCustomerSurname',
            t('backoffice.customerEventReports.fields.requestedCustomerSurname')
        ),
        ...identity,
        field(
            'amount',
            t('backoffice.customerEventReports.fields.amount'),
            'money'
        ),
        field(
            'description',
            t('backoffice.customerEventReports.fields.description')
        ),
    ],
    3: [
        field('userId', t('backoffice.customerEventReports.fields.userId')),
        ...identity,
        field(
            'referenceAccountCode',
            t('backoffice.customerEventReports.fields.referenceAccountCode')
        ),
        field(
            'referenceUserId',
            t('backoffice.customerEventReports.fields.referenceUserId')
        ),
        field(
            'referenceName',
            t('backoffice.customerEventReports.fields.referenceName')
        ),
        field(
            'referenceSurname',
            t('backoffice.customerEventReports.fields.referenceSurname')
        ),
    ],
    4: [
        ...identity,
        field('point', t('backoffice.customerEventReports.fields.point')),
    ],
    5: [
        ...identity,
        field(
            'productCode',
            t('backoffice.customerEventReports.fields.productCode')
        ),
        field(
            'productName',
            t('backoffice.customerEventReports.fields.productName')
        ),
        field('value', t('backoffice.customerEventReports.fields.value')),
        field(
            'deliveryStatus',
            t('backoffice.customerEventReports.fields.deliveryStatus'),
            'delivery'
        ),
    ],
}

export function eventDetails(event: {
    accountCode: string
    date: string
    entityData: unknown
    type: number
}) {
    const data = parse(event.entityData)
    return [
        ...(FIELDS_BY_TYPE[event.type] ?? []).map(({ format, key, label }) => ({
            label,
            value: display(data[key], format),
        })),
        {
            label: t('backoffice.customerEventReports.fields.date'),
            value: formatDateTime(event.date),
        },
    ]
}

export function eventPersonName(entityData: unknown): string {
    const data = parse(entityData)
    const pick = (keys: string[]) =>
        keys
            .map(key => data[key])
            .find(value => typeof value === 'string') ?? ''
    return `${pick(NAME_KEYS)} ${pick(SURNAME_KEYS)}`.trim()
}

function display(value: unknown, format: Format | undefined): string {
    if (value === null || value === undefined || value === '') return '-'
    if (typeof value === 'number') {
        if (format === 'money') return formatNumber(value)
        return format
            ? (OPTION_LABELS[format][value] ?? String(value))
            : String(value)
    }
    return typeof value === 'string' ? value : JSON.stringify(value)
}

function parse(entityData: unknown): Record<string, unknown> {
    const parsed = entityDataSchema.safeParse(entityData)
    return parsed.success ? parsed.data : {}
}
