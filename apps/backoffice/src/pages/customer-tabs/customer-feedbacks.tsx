import { useCustomer } from '@/pages/customers/use-customer'
import { FeedbackList } from '@/pages/feedbacks/feedback-list'

export function CustomerFeedbacks() {
    const { id } = useCustomer()
    return <FeedbackList scope={{ field: 'customerId', value: id }} />
}
