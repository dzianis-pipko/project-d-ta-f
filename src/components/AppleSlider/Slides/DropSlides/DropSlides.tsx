import { useMemo } from 'react'
import { Drop } from '@/api/drops'
import { DropSlide } from '@/components/AppleSlider/Slides/DropSlides/DropSlide'
import useBreakpoints from '@/utils/hooks/useBreakpoints'

interface DropSlidesProps {
    drops: Drop[]
}

export const DropSlides = ({ drops }: DropSlidesProps) => {
    const { isMobile } = useBreakpoints()
    const slideSpacing = useMemo(() => (isMobile ? 18 : 24), [isMobile])
    const filteredDrops = useMemo(() => {
        return drops.filter((drop) => drop.previewVideo || drop.previewImg)
    }, [drops])

    const slides = useMemo(
        () =>
            filteredDrops.map((drop, index) => (
                <DropSlide
                    drop={drop}
                    filteredDrops={filteredDrops}
                    slideSpacing={slideSpacing}
                    index={index}
                    key={index}
                />
            )),
        [filteredDrops, slideSpacing],
    )

    return (
        <>
            <svg className="filter" width="0" height="0">
                <defs>
                    <filter id="filter-crt-and-the-backlash">
                        <feColorMatrix
                            type="matrix"
                            values=".33 .33 .33 0 0 .33 .33 .33 0 0 .33 .33 .33 0 0 0 0 0 1 0"
                        ></feColorMatrix>
                        <feComponentTransfer colorInterpolationFilters="sRGB">
                            <feFuncR
                                type="table"
                                tableValues=".6078431373 1"
                            ></feFuncR>
                            <feFuncG
                                type="table"
                                tableValues=".2352941176 1"
                            ></feFuncG>
                            <feFuncB
                                type="table"
                                tableValues=".1294117647 1"
                            ></feFuncB>
                        </feComponentTransfer>
                    </filter>
                </defs>
            </svg>

            {slides}
        </>
    )
}
