import ArtistPage, {
    getArtistServerSideProps,
} from '../../components/artistPage'
import { GetServerSideProps } from 'next'

export default ArtistPage
export const getServerSideProps: GetServerSideProps<
    any,
    { id: string }
> = async (context) => {
    return await getArtistServerSideProps(context)
}
