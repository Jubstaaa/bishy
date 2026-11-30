import { StateMessage } from '@bishy/dashboard'

import { t } from '@/copy'

export function AccountCodeMissing() {
    return (
        <StateMessage
            empty={{
                hint: t('customer.friends.noAccountCode.hint'),
                title: t('customer.friends.noAccountCode.title'),
            }}
            isError={false}
            onRetry={() => undefined}
        />
    )
}
