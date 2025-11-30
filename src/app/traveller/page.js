import React from 'react'
import InnerBanner from '../components/utilities/InnerBanner'
import Breadcrumb from '../components/utilities/Breadcrumb'
import banner from "@/app/images/traveller/banner.webp"
import SenderSteps from '../components/utilities/SenderSteps'
import icon1 from "@/app/images/traveller/icon1.svg"
import icon2 from "@/app/images/traveller/icon2.svg"
import icon3 from "@/app/images/traveller/icon3.svg"
import btnBg from "@/app/images/traveller/btn-bg.webp"
import BenefitsSection from '../components/utilities/BenefitsSection'
import bgbanner from "@/app/images/traveller/bgbanner.webp"
import image1 from "@/app/images/traveller/image1.webp"
import image2 from "@/app/images/traveller/image2.webp"
import image3 from "@/app/images/traveller/image3.webp"
import CoverContent from '../components/utilities/CoverContent'
import bgsender from "@/app/images/traveller/bg.webp"
import Faqs from '../components/Faqs'



function page() {
    const faqData = [
        {
            question: 'How does Porterwings work?',
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        },
        {
            question: 'How do travelers get paid?',
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        },
        {
            question: 'Do I need to pay duties or taxes?',
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        },
        {
            question: 'What happens if something goes wrong?',
            answer: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
        }
    ];
    return (
        <>
            <InnerBanner
                title="For Travelers"
                description="How to deliver parcels with Porterwings and make money."
                image={banner}
            />
            <Breadcrumb />
            <SenderSteps
                color="#E96421"
                cardBg="#FFF0E8"
                cardOpacity={0.95}
                title={`I am a <b>Sender</b>`}
                subtitle="Simply follow these easy steps."

                steps={[
                    {
                        icon: icon1,
                        title: "Create Your Offer",
                        text: "List your upcoming trip or select from the list of existing sender offers.",
                    },
                    {
                        icon: icon2,
                        title: "Accept or Receive",
                        text: "Accept sender offer and receive package from first mile pick up or sender or pick it from our center.",
                    },
                    {
                        icon: icon3,
                        title: "Deliver and Get Paid",
                        text: "Deliver to last mile delivery or airport and get paid.",
                    },
                ]}

                ctaText="Get Started As Sender"
                ctaImage={btnBg}
                btnLink="#"
            />

            <BenefitsSection
                heroBg={bgbanner}

                title={`Benefits For <b>Travelers</b>`}
                subtitle="Save up to 95% of your Ticket Cost."

                color="#E96421"     // optional
                cardBg="#FFF0E8"    // optional

                items={[
                    {
                        id: "01",
                        title: "Earn While Traveling From All Worlds",
                        text: "Embark on a new era of travel with Porterwings – the platform that not only revolutionizes the way you explore but also allows you to make the most of your journey.",
                        image: image1,
                    },
                    {
                        id: "02",
                        title: "Don't Let Your Extra Luggage Space Go Waste!",
                        text: "Travelers on Porterwings enjoy the opportunity to minimize travel expenses by offering their extra luggage space. Bid on weight-sharing orders, choose the ones that align with your travel plans, and earn while you explore new destinations. We are a multi-income stream platform for Travelers.",
                        image: image2,
                    },
                    {
                        id: "03",
                        title: "Streamlined and Hassle-Free Process",
                        text: "Experience the massive cut on your ticket, list your luggage, choose competitive bids, and enjoy secure transactions. Elevate your journey with direct communication, and global, eco-conscious travel opportunities.",
                        image: image3,
                    },
                ]}
            />
            <CoverContent
                bgImage={bgsender}
                title="International Travel With Peace of Mind"
                description="Porterwings opens up opportunities for international travel. Whether you’re heading to a neighboring city embarking on a global adventure, Porterwings connects you with weight-sharing orders that align with your travel plans. Porterwings guarantees authenticity in every weight-sharing journey. Travel responsibly as Porterwings eco-conscious practices ensure your journey makes a positive impact."
            />

            <section className='md:py-16 py-10 md:w-[60%] mx-auto '>
                <Faqs faqData={faqData} heading={`Do You Have <b>Questions?</b>`} subtitle={`We have answers... Well, most of the times! <br> Below you’ll find answers to the most common questions, if you still can’t find the answer you’re looking for, just Contact us!`} />
            </section>
        </>
    )
}

export default page