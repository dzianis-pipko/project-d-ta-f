import { observer } from 'mobx-react'
import { Drop, RentToken, Token } from '@/api/drops'
import TokenPageComponent, {
    getTokenServerSideProps,
} from '@/pages/token/components/TokenPageComponent'
import { Suspense } from 'react'

interface IProps {
    initialToken: Token
    rentToken: RentToken
    drop: Drop
}

const Token = (props: IProps) => {
    return (
        <Suspense>
            <TokenPageComponent {...props} />
        </Suspense>
    )
}

export async function getServerSideProps(context: {
    params: { id: string; dropId: string }
}) {
    return await getTokenServerSideProps(context)
}

export default observer(Token)
