import type { CustomerGetFeedbackTemplatesForCustomerViewModel } from '@bishy/api'

export function TemplateChoice({
    checked,
    onSelect,
    template,
}: {
    checked: boolean
    onSelect: () => void
    template: CustomerGetFeedbackTemplatesForCustomerViewModel
}) {
    const inputId = `template-${template.id}`
    return (
        <div className="flex items-start gap-3 rounded-2xl bg-surface p-4 ring-1 ring-foreground/10 has-[:checked]:ring-2 has-[:checked]:ring-primary">
            <input
                checked={checked}
                className="mt-1"
                id={inputId}
                name="template"
                onChange={onSelect}
                type="radio"
            />
            <label className="cursor-pointer" htmlFor={inputId}>
                <span className="block font-medium">{template.title}</span>
                <span className="block text-sm text-muted-foreground">
                    {template.message}
                </span>
            </label>
        </div>
    )
}
