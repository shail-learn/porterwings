import React from 'react'
import InnerBanner from '@/app/components/utilities/InnerBanner'
import banner from "@/app/images/about/about-banner.webp"
import Breadcrumb from '../components/utilities/Breadcrumb'
import { About } from '../components/home/AboutHowTraveller'
import MissionSection from '../components/about/MissionSection'
import VisionSection from '../components/about/VisionSection'
import bgmission from "@/app/images/about/mission-bg.webp"
import missionImg from "@/app/images/about/mission-img.webp"
import visionImg from "@/app/images/about/vision.webp"
import HeroIntro from '../components/about/HeroIntro'
import heroImg from "@/app/images/about/smart.webp"




function page() {
    return (
        <>
            <InnerBanner
                title="About Us"
                description="Save Money Shipping. Make Money Traveling."
                image={banner}
            />
            <Breadcrumb />
            <About />
            <MissionSection
                title={`Our <b>Mission</b>`}
                description="Our mission is to make courier services and travel more accessible and affordable than ever before. We aim to offer a fast, secure, and convenient way for users to send items, while empowering travelers to earn extra income safely and effortlessly during their journeys."
                leftImage={missionImg}
                bgImage={bgmission}
            />
            <VisionSection
                title={`Our <b>Vision</b>`}
                tagline="Travel. Carry. Earn."
                description={`Our vision is to foster greater global connectivity—creating an ecosystem of people, places, and things that seamlessly link the world, anytime and anywhere. <br><br> We strive to redefine the travel experience by connecting travelers and luggage senders through an innovative mobile app. Our goal is to build a connected community that transforms the way people travel—across India and around the world.`}
                image={visionImg}
            />

            <HeroIntro
                title="Send Smart. Travel Farther."
                highlight="One Delivery At A Time."
                description="Connect with trusted travelers heading your way. Save money, send faster. Our unique platform brings together senders and travelers."
                image={heroImg}
            />

        </>
    )
}

export default page