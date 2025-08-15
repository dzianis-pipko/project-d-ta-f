import { observer } from 'mobx-react'
import { Drop, getFutureDropById } from '@/api/drops'
import { DropComponent } from '@/pages/drop/components/DropComponent'
import { convertMetadatableObjectToOpengraphItems } from '@/utils/metadata'

interface IProps {
    drop: Drop
    type: 'upcoming' | 'current'
}

function Drop({ drop, type }: IProps) {
    return <DropComponent drop={drop} type={type} />
}

export default observer(Drop)

// This gets called on every request
export async function getServerSideProps(/*context: { params: { id: string } }*/) {
    const type = 'upcoming'
    const drop = await getFutureDropById()

    const openGraphData = convertMetadatableObjectToOpengraphItems(drop)

    return {
        props: {
            drop: {
                ...drop,
                tokens: drop.tokens.map((t, index) => ({
                    ...t,
                    tokenID: t.tokenID ? t.tokenID : index + 1,
                })),
            },
            type: type,
            openGraphData,
        },
    }
}
