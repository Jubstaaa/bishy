import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { PostIndex } from '@/features/documents/post-index'

afterEach(cleanup)

describe('PostIndex', () => {
    it('lists posts with a formatted date and a link to the post', async () => {
        const { container, getByRole } = render(
            <PostIndex
                basePath="/blogs"
                description="Açıklama"
                posts={[
                    {
                        date: '2025-03-01',
                        description: 'Özet',
                        slug: 'ilk',
                        title: 'İlk yazı',
                    },
                ]}
                title="Bishy Blog"
            />
        )
        expect(
            getByRole('link', { name: 'İlk yazı' }).getAttribute('href')
        ).toBe('/blogs/ilk')
        expect(container.textContent).toContain('01 Mart 2025')
        expect((await axe(container)).violations).toEqual([])
    })

    it('shows the empty message when there are no posts', () => {
        const { getByText, queryAllByRole } = render(
            <PostIndex
                basePath="/press-releases"
                description="Açıklama"
                empty="Henüz yok"
                posts={[]}
                title="Basında Biz"
            />
        )
        expect(getByText('Henüz yok')).toBeTruthy()
        expect(queryAllByRole('listitem')).toHaveLength(0)
    })
})
