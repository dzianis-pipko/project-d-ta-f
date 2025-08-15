import { observer } from 'mobx-react'
import { Token } from '@/api/drops'
import { Suspense } from 'react'
import TokenPageComponentItem, {
    getTokenServerSideProps,
} from '../components/TokenPageComponentItem'

interface IProps {
    id: number
    initialToken: Token
}

const TokenItem = (props: IProps) => {
    return (
        <Suspense>
            <TokenPageComponentItem {...props} />
        </Suspense>
    )
}

export async function getServerSideProps(context: {
    params: { id: string; dropId: string }
}) {
    return await getTokenServerSideProps(context)
}

export default observer(TokenItem)
