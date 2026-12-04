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
import { CarriedFormField, TextFormField } from './fields'
import { FileFormField } from './FileFormField'
import { ImageFormField } from './ImageFormField'

const rowSchema = z.object({
    fieldKey: z.string(),
    id: z.string().optional(),
    languageCode: z.string(),
})

export interface LocalizedField {
    file?: boolean
    image?: boolean
    label: string
    multiline?: boolean
    name: string
}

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
                        className="flex flex-col gap-4 rounded-xl border p-4"
                        key={row.fieldKey}>
                        <legend className="px-1 text-sm font-medium">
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
                        {fields.map(field => {
                            const fieldName =
                                `${name}.${String(index)}.${field.name}` as FieldPath<T>
                            if (field.file === true)
                                return (
                                    <FileFormField
                                        control={control}
                                        key={field.name}
                                        label={field.label}
                                        path={`${name}.${String(index)}`}
                                    />
                                )
                            return field.image === true ? (
                                <ImageFormField
                                    control={control}
                                    key={field.name}
                                    label={field.label}
                                    name={fieldName}
                                />
                            ) : (
                                <TextFormField
                                    control={control}
                                    key={field.name}
                                    label={field.label}
                                    multiline={field.multiline === true}
                                    name={fieldName}
                                />
                            )
                        })}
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
                            append({ languageCode: code, status: 0 } as never)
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
