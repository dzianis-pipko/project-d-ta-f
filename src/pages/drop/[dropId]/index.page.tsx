import { observer } from 'mobx-react'
import { Drop, getCurrentDropById, getCurrentDropBySlug } from '@/api/drops'
import { DropComponent } from '@/pages/drop/components/DropComponent'
import { convertMetadatableObjectToOpengraphItems } from '@/utils/metadata'
import { hasOnlyDigits } from '@/utils/hasOnlyDigits'

interface IProps {
    drop: Drop
    type: 'upcoming' | 'current'
}

function Drop({ drop, type }: IProps) {
    return <DropComponent drop={drop} type={type} />
}

export default observer(Drop)

// This gets called on every request
export async function getServerSideProps(context: {
    params: { dropId: string }
}) {
    const type = 'current'
    let drop
    if (hasOnlyDigits(context.params.dropId)) {
        drop = await getCurrentDropById()
    } else {
        drop = await getCurrentDropBySlug(context.params.dropId)
    }
    const openGraphData = convertMetadatableObjectToOpengraphItems(drop)
    return { props: { drop, type: type, openGraphData } }
}
