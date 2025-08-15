import React, { useEffect, useMemo } from 'react'
import DOMPurify from 'dompurify'

type CleanTextComponentProps = {
    text: string
    onExtractTitles?: (titles: { id: string; title: string }[]) => void
}

const CleanTextComponent: React.FC<CleanTextComponentProps> = ({
    text,
    onExtractTitles,
}) => {
    const cleanText = DOMPurify.sanitize(text, {})
    const sanitizedText = cleanText.replace(/<p><br\s*\/?><\/p>/g, '')

    const regexH1 = /<h1\b([^>]*)>(.*?)<\/h1>/i
    const regexH2 = /<h2\b([^>]*)>(.*?)<\/h2>/gi

    const { modifiedText, titles } = useMemo(() => {
        let modifiedText = sanitizedText
        const titles: { id: string; title: string }[] = []

        const h1Match = regexH1.exec(sanitizedText)
        if (h1Match) {
            const h1Title = h1Match[2].trim()
            const cleanedH1Title = h1Title.replace(/^\d+\.\s*/, '').trim()
            const h1Id = cleanedH1Title
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^\w-]+/g, '')

            titles.push({ id: h1Id, title: 'Introduction' })
            const h1Replacement = `<h1${h1Match[1]} id="${h1Id}">${h1Title}</h1>`
            modifiedText = modifiedText.replace(h1Match[0], h1Replacement)
        }

        let match
        while ((match = regexH2.exec(sanitizedText)) !== null) {
            const title = match[2].trim()

            if (title === '' || title === '<br>') {
                modifiedText = modifiedText.replace(match[0], '')
                continue
            }

            const cleanedTitle = title.replace(/^\d+\.\s*/, '').trim()
            const id = cleanedTitle
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^\w-]+/g, '')

            titles.push({ id, title: cleanedTitle })
            const replacement = `<h2${match[1]} id="${id}">${title}</h2>`
            modifiedText = modifiedText.replace(match[0], replacement)
        }

        return { modifiedText, titles }
    }, [sanitizedText])

    useEffect(() => {
        if (onExtractTitles) {
            onExtractTitles(titles)
        }
    }, [titles, onExtractTitles])

    return <div dangerouslySetInnerHTML={{ __html: modifiedText }} />
}

export default CleanTextComponent
