import { t } from '@/copy'

export function PageTitle({ title }: { title: string }) {
    return <title>{`${title} | ${t('customer.appName')}`}</title>
}
