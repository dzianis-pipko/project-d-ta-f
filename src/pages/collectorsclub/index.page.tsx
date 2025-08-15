import { observer } from 'mobx-react'
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation'
import { Footer } from '@/components/Footer/Footer'
import React from 'react'
import { CollectorsClubSection } from '@/components/MainPageComponents/CollectorsClubSection/CollectorsClubSection'
import { News, getNews } from '@/api/news'
import {
    Banner,
    CitySlide,
    HeroSlide,
    Partner,
    getBanner,
    getCenterSlider,
    CenterSlide,
    getCitySlides,
    getHeroSlides,
    getPartners,
} from '@/api/main'
import { SubscribeSection } from '@/components/MainPageComponents/SubscribeSection/SubscribeSection'
import { HowToEnterSection } from '@/components/CollectorsClubComponents/HowToEnterSection/HowToEnterSection'
import { InterventionsSection } from '@/components/CollectorsClubComponents/InterventionsSection/InterventionsSection'
import { CollectorsBanner } from '@/components/CollectorsClubComponents/CollectorsBanner/CollectorsBanner'
import { BenefitsSection } from '@/components/CollectorsClubComponents/BenefitsSection/BenefitsSection'

interface IProps {
    news: News[]
    citySlides: CitySlide[]
    partners: Partner[]
    heroSlides: HeroSlide[]
    banner: Banner
    centerSlider: CenterSlide[]
}

function CollectorsClub({ citySlides, banner, centerSlider }: IProps) {
    // const [email, setEmail] = useState('')
    // const [successMessage,setSuccessMessage] = useState('')

    // const onSubmit = async () => {
    //   await axios
    //     .post('/api/mailchimp', {
    //       email_address: email,
    //       group: MailerLiteGroups.CollectorClub,
    //     })
    //     .then(() => {
    //       setSuccessMessage('Thank you! Check your inbox.')
    //       setEmail('')
    //       setTimeout(() => {
    //         setSuccessMessage('')
    //       }, 3000)
    //     })
    //     .catch()
    // }

    return (
        <>
            <HeaderNavigation mode={'light'} />
            <CollectorsBanner banner={banner} />
            <BenefitsSection />
            <InterventionsSection centerSlider={centerSlider} />
            <HowToEnterSection />
            <CollectorsClubSection citySlides={citySlides} />
            <SubscribeSection />

            <Footer mode={'light'} />
        </>
    )
}

export default observer(CollectorsClub)

// This gets called on every request
export async function getServerSideProps() {
    const [news, citySlides, partners, heroSlides, banner, centerSlider] =
        await Promise.all([
            getNews(),
            getCitySlides(),
            getPartners(),
            getHeroSlides(),
            getBanner(),
            getCenterSlider(),
        ])
    return {
        props: { news, citySlides, partners, heroSlides, banner, centerSlider },
    }
}
