import Head from 'next/head'

interface IProps {
    asPath: string
}

export default function CanonicalURL({ asPath }: IProps) {
    const siteUrl = 'https://taex.com'
    const cleanPath = asPath.split('#')[0].split('?')[0]
    const canonicalUrl = `${siteUrl}` + (asPath === '/' ? '' : cleanPath)

    return (
        <Head>
            <link rel="canonical" href={canonicalUrl} />
        </Head>
    )
}
