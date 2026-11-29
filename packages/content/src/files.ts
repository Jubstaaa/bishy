import type { Root } from 'mdast'

import { globSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import remarkFrontmatter from 'remark-frontmatter'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import { VFile } from 'vfile'
import { matter } from 'vfile-matter'

import type { FrontMatter } from './frontmatter'

import { frontMatterSchema } from './frontmatter'

const SRC = import.meta.dirname

const parser = unified()
    .use(remarkParse)
    .use(remarkFrontmatter)
    .use(() => (_tree: Root, file: VFile) => {
        matter(file)
    })

export interface ContentFile {
    body: string
    frontmatter: FrontMatter
    key: string
}

export function readContentFiles(): ContentFile[] {
    return globSync('*/*.mdx', { cwd: SRC })
        .toSorted()
        .map(path => {
            const file = new VFile({
                path,
                value: readFileSync(join(SRC, path), 'utf8'),
            })
            const tree = parser.parse(file)
            parser.runSync(tree, file)
            const end = tree.children.find(node => node.type === 'yaml')
                ?.position?.end.offset
            if (end === undefined) {
                throw new Error(`${path} has no front matter`)
            }
            return {
                body: String(file).slice(end).replace(/^\n+/, ''),
                frontmatter: frontMatterSchema.parse(file.data.matter),
                key: path.replace(/\.mdx$/, ''),
            }
        })
}
