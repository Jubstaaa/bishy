import { Navigate, useParams } from 'react-router'

export function TransferLink() {
    const { code = '' } = useParams()
    return (
        <Navigate
            replace
            to={`/send?accountCode=${encodeURIComponent(code)}`}
        />
    )
}
