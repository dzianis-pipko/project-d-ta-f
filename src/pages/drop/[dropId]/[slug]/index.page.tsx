import { observer } from 'mobx-react'
import { Drop, getCurrentDropById } from '@/api/drops'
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
export async function getServerSideProps(/*context: {
    params: { dropId: string }
}*/) {
    const type = 'current'
    const drop = await getCurrentDropById()
    const openGraphData = convertMetadatableObjectToOpengraphItems(drop)
    return { props: { drop, type: type, openGraphData } }
}
