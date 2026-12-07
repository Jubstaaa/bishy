import type { EmployeeGetLogByIdViewModel } from '@bishy/api'

import { formatDateTime, ShowPage } from '@bishy/dashboard'

import { t } from '@/copy'
import {
    LOG_PLATFORMS,
    LOG_TYPES,
    TOKEN_TYPES,
    USER_TYPES,
} from '@/enum-options'
import { OptionLabel } from '@/option-label'

type Column =
    | 'body'
    | 'date'
    | 'deviceName'
    | 'elapsed'
    | 'ipAddress'
    | 'logType'
    | 'method'
    | 'operatingSystem'
    | 'path'
    | 'platformType'
    | 'query'
    | 'requestId'
    | 'response'
    | 'statusCode'
    | 'tokenType'
    | 'userAgent'
    | 'userId'
    | 'userType'

type Log = EmployeeGetLogByIdViewModel

const label = (key: Column) => t(`backoffice.logs.columns.${key}`)

export function LogShow() {
    return (
        <ShowPage<Log>
            items={log => [
                { label: label('date'), value: formatDateTime(log.date) },
                { label: label('method'), value: log.method },
                { label: label('path'), value: log.path },
                { label: label('query'), value: log.query },
                { label: label('statusCode'), value: log.statusCode },
                {
                    label: label('logType'),
                    value: (
                        <OptionLabel options={LOG_TYPES} value={log.logType} />
                    ),
                },
                {
                    label: label('elapsed'),
                    value: String(log.elapsedMilliseconds),
                },
                { label: label('requestId'), value: log.requestId },
                { label: label('userId'), value: log.userId },
                {
                    label: label('userType'),
                    value: (
                        <OptionLabel
                            options={USER_TYPES}
                            value={log.userType ?? ''}
                        />
                    ),
                },
                {
                    label: label('tokenType'),
                    value: (
                        <OptionLabel
                            options={TOKEN_TYPES}
                            value={log.tokenType ?? ''}
                        />
                    ),
                },
                {
                    label: label('platformType'),
                    value: (
                        <OptionLabel
                            options={LOG_PLATFORMS}
                            value={log.platformType ?? ''}
                        />
                    ),
                },
                { label: label('ipAddress'), value: log.ipAddress },
                { label: label('userAgent'), value: log.userAgent },
                { label: label('deviceName'), value: log.deviceName },
                { label: label('operatingSystem'), value: log.operatingSystem },
                { label: label('body'), value: <Payload value={log.body} /> },
                {
                    label: label('response'),
                    value: <Payload value={log.response} />,
                },
            ]}
            title={t('backoffice.logs.show.title')}
        />
    )
}

function Payload({ value }: { value: string }) {
    return (
        <pre className="max-h-96 overflow-auto rounded-md bg-muted p-3 font-mono text-xs break-all whitespace-pre-wrap">
            {value}
        </pre>
    )
}
