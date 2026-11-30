import { z } from 'zod'

const imageSchema = z.object({
    large: z.string().nullish(),
    medium: z.string().nullish(),
    small: z.string().nullish(),
    thumbnail: z.string().nullish(),
})

export function imageUrlOf(image: unknown): string | undefined {
    const parsed = imageSchema.safeParse(image)
    if (!parsed.success) return undefined
    const { large, medium, small, thumbnail } = parsed.data
    return large ?? medium ?? small ?? thumbnail ?? undefined
}

export function thumbnailUrlOf(image: unknown): string | undefined {
    const parsed = imageSchema.safeParse(image)
    if (!parsed.success) return undefined
    const { large, medium, small, thumbnail } = parsed.data
    return thumbnail ?? small ?? medium ?? large ?? undefined
}
