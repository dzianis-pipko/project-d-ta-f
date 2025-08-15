export const getLinkWithSlug = (
    link: string,
    object: { slug: string | null },
) => {
    return link + (object.slug ? `/${object.slug}` : '')
}
