import { IOpenGraphDataItem } from '@/components/_meta'

export interface IObjectWithMetadata {
    seoTitle: string | null
    seoDescription: string | null
    seoKeywords: string | null
    ogImg: string | null
    slug: string | null
}

export const defaultMetadataValues = {
    description:
        'TAEX is an interdisciplinary platform for artists, curators, and collectors to discuss, showcase, and sell crypto art.',
    keywords: 'TAEX, Ethereum, art blockchain',
    'og:image': '/TAEX.png',
}

export const defaultOpenGraphData: IOpenGraphDataItem[] = [
    {
        name: 'description',
        content: defaultMetadataValues.description,
    },
    { name: 'keywords', content: defaultMetadataValues.keywords },
    { property: 'og:title', content: 'TAEX' },
    {
        property: 'og:description',
        content: defaultMetadataValues.description,
    },
    { property: 'og:image', content: defaultMetadataValues['og:image'] },
]

export const convertMetadatableObjectToOpengraphItems = (
    object: IObjectWithMetadata,
): IOpenGraphDataItem[] => {
    return [
        { property: 'og:title', content: object.seoTitle || 'TAEX' },
        {
            property: 'og:description',
            content: object.seoDescription || defaultMetadataValues.description,
        },
        {
            property: 'og:image',
            content: object.ogImg || defaultMetadataValues['og:image'],
        },
        {
            name: 'description',
            content: object.seoDescription || defaultMetadataValues.description,
        },
        {
            name: 'keywords',
            content: object.seoKeywords || defaultMetadataValues.keywords,
        },
    ].filter((item) => item.content !== '')
}
