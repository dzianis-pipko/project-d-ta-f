import { observer } from 'mobx-react'
import { Token } from '@/api/drops'
import { getTokenServerSideProps } from '@/pages/token/components/TokenPageComponent'
import { Suspense } from 'react'
import TokenPageComponentItem from '../../components/TokenPageComponentItem'
// import { TokenWithLink } from '@/pages/artist/components/artistPage'
// import { Drop, RentToken, Token } from '@/api/drops'

interface IProps {
    id: number
    initialToken: Token
    // tokens: TokenWithLink[]
    // rentToken: RentToken
    // drop: Drop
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
