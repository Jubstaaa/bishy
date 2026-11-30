import { Field, FieldLabel } from '@bishy/ui/components/field'
import { Switch } from '@bishy/ui/components/switch'

import { t } from '@/copy'

export function AddAsFriendField({
    checked,
    onChange,
}: {
    checked: boolean
    onChange: (checked: boolean) => void
}) {
    return (
        <Field orientation="horizontal">
            <Switch
                checked={checked}
                id="add-as-friend"
                onCheckedChange={onChange}
            />
            <FieldLabel htmlFor="add-as-friend">
                {t('customer.money.addAsFriend')}
            </FieldLabel>
        </Field>
    )
}
