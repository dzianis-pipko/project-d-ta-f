import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import React from 'react'
import { Footer } from '@/components/Footer/Footer'
import { observer } from 'mobx-react'
import { CollectorsClubSection } from '@/components/MainPageComponents/CollectorsClubSection/CollectorsClubSection'
import { CitySlide, Partner, getCitySlides, getPartners } from '@/api/main'
import { PartnersSection } from '@/components/MainPageComponents/PartnersSection/PartnersSection'
import { MarketplaceSection } from '@/components/AboutPageComponents/MarketplaceSection/MarketplaceSection'
import { AboutTheCompanySection } from '@/components/AboutPageComponents/AboutTheCompany/AboutTheCompanySection'
import { VideoSection } from '@/components/AboutPageComponents/VideoSection/VideoSection'
import { AdvisorsSection } from '@/components/AboutPageComponents/AdvisorsSection/AdvisorsSection'
import { CuratorsSection } from '@/components/AboutPageComponents/CuratorsSection/CuratorsSection'
import { ServicesSections } from '@/components/AboutPageComponents/ServicesSections/ServicesSections'
import { PressSection } from '@/components/AboutPageComponents/PressSection/PressSection'
import { ContactSection } from '@/components/AboutPageComponents/ContactSection/ContactSection'
import { ProcessSection } from '@/components/AboutPageComponents/ProcessSection/ProcessSection'
import { getAboutVideoBanner, IAboutVideoBanner } from '@/api/about'
import { getAdvisors, IAdvisors } from '@/api/advisors'

interface IProps {
    citySlides: CitySlide[]
    partners: Partner[]
    aboutVideoBanner: IAboutVideoBanner
    advisors: IAdvisors[]
}

function About({ citySlides, partners, aboutVideoBanner, advisors }: IProps) {
    return (
        <>
            <HeaderNavigation mode={'light'} />
            <MarketplaceSection />
            <VideoSection aboutVideoBanner={aboutVideoBanner} />
            <AboutTheCompanySection />
            <ProcessSection />
            <AdvisorsSection aboutAdvisors={advisors} />
            <CuratorsSection />
            <ServicesSections />
            <CollectorsClubSection citySlides={citySlides} />
            <PartnersSection partners={partners} />
            <PressSection />
            <ContactSection />
            <Footer mode={'light'} />
        </>
    )
}

export default observer(About)

// This gets called on every request
export async function getServerSideProps() {
    try {
        const citySlides = await getCitySlides()
        const partners = await getPartners()
        const aboutVideoBanner = await getAboutVideoBanner()
        const advisors = await getAdvisors()

        return {
            props: {
                citySlides,
                partners,
                aboutVideoBanner,
                advisors,
            },
        }
    } catch (error) {
        console.error('Failed to fetch data:', error)
        return {
            props: {
                citySlides: [],
                partners: [],
                aboutVideoBanner: {},
                advisors: [],
            },
        }
    }
}
