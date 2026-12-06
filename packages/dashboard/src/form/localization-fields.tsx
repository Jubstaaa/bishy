import { EntityStatus } from '@bishy/api'
import { Button } from '@bishy/ui/components/button'
import {
    type ArrayPath,
    type Control,
    type FieldPath,
    type FieldValues,
    useFieldArray,
} from 'react-hook-form'
import { z } from 'zod'

import { t } from '../copy'
import { CarriedFormField } from './fields'
import { type LocalizedField, LocalizedInput } from './localized-input'

const rowSchema = z.object({
    fieldKey: z.string(),
    id: z.string().optional(),
    languageCode: z.string(),
})

const LANGUAGES = [
    { code: 'tr', label: t('dashboard.localization.tr'), required: true },
    { code: 'en', label: t('dashboard.localization.en'), required: false },
] as const

export function LocalizationFields<T extends FieldValues>({
    control,
    fields,
}: {
    control: Control<T>
    fields: LocalizedField[]
}) {
    const name = 'localizations' as ArrayPath<T>
    const {
        append,
        fields: arrayRows,
        remove,
    } = useFieldArray({ control, keyName: 'fieldKey', name })
    const rows = arrayRows.map(row => rowSchema.parse(row))
    const present = rows.map((row): string => row.languageCode)
    return (
        <div className="flex flex-col gap-4">
            {rows.map((row, index) => {
                const language = LANGUAGES.find(
                    ({ code }) => code === present[index]
                )
                const removable = !language?.required && !row.id
                return (
                    <fieldset
                        className="flex flex-col gap-4 rounded-xl p-4 ring-1 ring-border"
                        key={row.fieldKey}>
                        <legend className="px-1 text-sm font-semibold text-foreground">
                            {language?.label}
                        </legend>
                        {['id', 'status'].map(carried => (
                            <CarriedFormField
                                control={control}
                                key={carried}
                                name={
                                    `${name}.${String(index)}.${carried}` as FieldPath<T>
                                }
                            />
                        ))}
                        {fields.map(field => (
                            <LocalizedInput
                                control={control}
                                field={field}
                                key={field.name}
                                prefix={`${name}.${String(index)}`}
                            />
                        ))}
                        {removable ? (
                            <Button
                                className="self-start"
                                onClick={() => {
                                    remove(index)
                                }}
                                type="button"
                                variant="ghost">
                                {t('dashboard.localization.remove', {
                                    language: language?.label ?? '',
                                })}
                            </Button>
                        ) : null}
                    </fieldset>
                )
            })}
            {LANGUAGES.filter(({ code }) => !present.includes(code)).map(
                ({ code, label }) => (
                    <Button
                        className="self-start"
                        key={code}
                        onClick={() => {
                            append({
                                languageCode: code,
                                status: EntityStatus.ACTIVE,
                            } as never)
                        }}
                        type="button"
                        variant="outline">
                        {t('dashboard.localization.add', { language: label })}
                    </Button>
                )
            )}
        </div>
    )
}
