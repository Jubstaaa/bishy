import { useCustomer } from '@/pages/customers/useCustomer'
import { FeedbackList } from '@/pages/feedbacks/FeedbackList'

export function CustomerFeedbacks() {
    const { id } = useCustomer()
    return <FeedbackList scope={{ field: 'customerId', value: id }} />
}
