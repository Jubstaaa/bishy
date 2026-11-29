import { parse } from 'yaml'

export interface FrontMatter {
    date?: string
    description?: string
    slug: string
    title: string
}

export interface SplitDocument {
    body: string
    frontmatter: FrontMatter
}

const FRONT_MATTER = /^---\n([\s\S]*?)\n---\n\n/

export function splitFrontMatter(raw: string): SplitDocument {
    const match = FRONT_MATTER.exec(raw)
    if (!match?.[1]) {
        throw new Error('missing front matter')
    }
    const data: unknown = parse(match[1])
    return {
        body: raw.slice(match[0].length),
        frontmatter: toFrontMatter(data),
    }
}

function toFrontMatter(data: unknown): FrontMatter {
    if (typeof data !== 'object' || data === null) {
        throw new TypeError('front matter must be a mapping')
    }
    const { date, description, slug, title } = data as Record<string, unknown>
    if (typeof title !== 'string' || typeof slug !== 'string') {
        throw new TypeError('front matter needs a string title and slug')
    }
    return {
        ...(typeof date === 'string' ? { date } : {}),
        ...(typeof description === 'string' ? { description } : {}),
        slug,
        title,
    }
}
