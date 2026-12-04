import { cssColorOf } from './argb-color'

export function ColorSwatches({ colors }: { colors: number[] }) {
    return (
        <ul className="flex flex-wrap gap-1">
            {colors.map((color, index) => (
                <li
                    className="size-6 rounded-md border"
                    key={`${String(index)}-${String(color)}`}
                    style={{ backgroundColor: cssColorOf(color) }}
                    title={cssColorOf(color)}
                />
            ))}
        </ul>
    )
}
