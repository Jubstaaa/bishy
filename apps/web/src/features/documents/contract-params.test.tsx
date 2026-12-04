import type { MDXComponents } from 'mdx/types'

import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import {
    ContractNotice,
    ContractParam,
} from '@/features/documents/contract-params'
import { DocumentPage } from '@/features/documents/document-page'

const NOTICE =
    'Bu belge, bağlantıdaki bilgilerle doldurulmuş bir bilgilendirme örneğidir; bağlayıcı sipariş sözleşmesi uygulama içinde size sunulandır.'

let search = ''

vi.mock('next/navigation', () => ({
    useSearchParams: () => new URLSearchParams(search),
}))

function Body({ components }: { components?: MDXComponents }) {
    const Param = components?.Param as typeof ContractParam | undefined
    return (
        <p data-testid="body">
            {Param ? <Param name="first_name" /> : null}|
            {Param ? <Param name="last_name" /> : null}
        </p>
    )
}

function renderPage(query: string) {
    search = query
    vi.stubEnv('API_URL', 'https://api.example.com')
    vi.stubEnv('DEPLOY_ENV', 'dev')
    vi.stubEnv('SITE_URL', 'https://test.bishy.com.tr')
    return render(
        <DocumentPage
            components={{ Param: ContractParam }}
            Content={Body}
            crumbs={[]}
            notice={<ContractNotice />}
            title="Sözleşme"
        />
    )
}

afterEach(() => {
    cleanup()
    vi.unstubAllEnvs()
})

describe('contract page', () => {
    it('shows the notice at the top when a parameter is present', () => {
        const { container, getByRole } = renderPage('first_name=Ay%C5%9Fe')
        expect(getByRole('note').textContent).toBe(NOTICE)
        expect(container.querySelector('article')?.firstElementChild).toBe(
            getByRole('note')
        )
    })

    it('fills the placeholders from the query string', () => {
        const { getByTestId } = renderPage('first_name=Ay%C5%9Fe&last_name=Y')
        expect(getByTestId('body').textContent).toBe('Ayşe|Y')
    })

    it('shows no notice and leaves blanks without parameters', () => {
        const { getByTestId, queryByRole } = renderPage('')
        expect(queryByRole('note')).toBeNull()
        expect(getByTestId('body').textContent).toBe('|')
    })

    it('renders values as trimmed, length-limited text only', () => {
        const payload = `  <img src=x onerror=alert(1)>${'b'.repeat(300)}  `
        const { container, getByTestId } = renderPage(
            `first_name=${encodeURIComponent(payload)}&last_name=Y%C4%B1lmaz&last_name=x`
        )
        const body = getByTestId('body')
        expect(body.querySelector('img')).toBeNull()
        expect(container.querySelector('img')).toBeNull()
        const [first = '', last = ''] = body.textContent.split('|')
        expect(first).toHaveLength(200)
        expect(first.startsWith('<img src=x onerror=alert(1)>')).toBe(true)
        expect(last).toBe('Yılmaz')
    })
})
