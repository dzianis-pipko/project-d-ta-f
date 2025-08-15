import { defaultMetadataValues, defaultOpenGraphData } from '@/utils/metadata'

export interface IOpenGraphDataItem {
    property?: string
    name?: string
    content: string
}

interface IProps {
    openGraphData?: IOpenGraphDataItem[]
}

export const MetaTags = ({ openGraphData = defaultOpenGraphData }: IProps) => {
    return (
        <>
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />
            <meta name="theme-color" content="#000" />

            {openGraphData.map((item, index) => (
                <meta key={index} {...item} />
            ))}

            <link rel="icon" href="/favicon.ico" />

            {/* if openGraph data og:image is the same as deafult add image size to meta tags*/}
            {openGraphData.find((item) => item.property === 'og:image')
                ?.content === defaultMetadataValues['og:image'] && (
                <>
                    <meta property="og:image:width" content="1680" />
                    <meta property="og:image:height" content="900" />
                </>
            )}

            <meta property="og:site_name" content="TAEX" />

            <meta property="og:image:type" content="image/png" />

            {/*manifest.json provides metadata used when your web app is installed on a*/}
            {/*user's mobile device or desktop. See https://developers.google.com/web/fundamentals/web-app-manifest/*/}
            <link rel="manifest" href="/manifest.json" />
        </>
    )
}
