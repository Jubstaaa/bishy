import { SwitchItem } from '@bishy/dashboard'

import { t } from '@/copy'

export function AddAsFriendField({
    checked,
    onChange,
}: {
    checked: boolean
    onChange: (checked: boolean) => void
}) {
    return (
        <SwitchItem
            checked={checked}
            label={t('customer.money.addAsFriend')}
            onCheckedChange={onChange}
        />
    )
}
