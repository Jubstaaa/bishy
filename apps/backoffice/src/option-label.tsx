export function OptionLabel({
    options,
    value,
}: {
    options: { label: string; value: number | string }[]
    value: number | string
}) {
    return <>{options.find(option => option.value === value)?.label ?? value}</>
}
