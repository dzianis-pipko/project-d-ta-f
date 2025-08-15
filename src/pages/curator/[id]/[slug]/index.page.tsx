import CuratorPage, {
    getCuratorServerSideProps,
} from '../../components/curatorPage'
import { GetServerSideProps } from 'next'

export default CuratorPage
export const getServerSideProps: GetServerSideProps<
    any,
    { id: string }
> = async (context) => {
    return await getCuratorServerSideProps(context)
}
