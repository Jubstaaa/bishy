import { accountCodeOf } from '@/friends/appLinks'
import { QrScanDialog } from '@/friends/QrScanDialog'

export function AccountCodeScan({
    label,
    onCode,
    onInvalid,
}: {
    label?: string
    onCode: (accountCode: string) => void
    onInvalid: () => void
}) {
    return (
        <QrScanDialog
            {...(label ? { label } : {})}
            onDetect={value => {
                const code = accountCodeOf(value)
                if (code) onCode(code)
                else onInvalid()
            }}
        />
    )
}
