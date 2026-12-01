import { Toggle } from '@bishy/ui/kit'

import { t } from '@/copy'

export function AddAsFriendField({
    checked,
    onChange,
}: {
    checked: boolean
    onChange: (checked: boolean) => void
}) {
    return (
        <Toggle
            isSelected={checked}
            label={t('customer.money.addAsFriend')}
            onChange={onChange}
        />
    )
}
