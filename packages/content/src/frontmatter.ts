import { z } from 'zod'

export const frontMatterSchema = z.strictObject({
    date: z.string().optional(),
    description: z.string().optional(),
    slug: z.string(),
    title: z.string(),
})

export type FrontMatter = z.infer<typeof frontMatterSchema>
