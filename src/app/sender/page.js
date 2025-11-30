import React from 'react'
import InnerBanner from '../components/utilities/InnerBanner'
import Breadcrumb from '../components/utilities/Breadcrumb'
import banner from "@/app/images/sender/sender-banner.webp"
import SenderSteps from '../components/utilities/SenderSteps'
import icon1 from "@/app/images/sender/icon1.svg"
import icon2 from "@/app/images/sender/icon2.svg"
import icon3 from "@/app/images/sender/icon3.svg"
import btnBg from "@/app/images/sender/bg-bg.webp"
import BenefitsSection from '../components/utilities/BenefitsSection'
import bgbanner from "@/app/images/sender/bgbanner.webp"
import image1 from "@/app/images/sender/image1.webp"
import image2 from "@/app/images/sender/image2.webp"
import image3 from "@/app/images/sender/image3.webp"
import CoverContent from '../components/utilities/CoverContent'
import bgsender from "@/app/images/sender/bg.webp"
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
                title="For Sender"
                description="How to send parcels & packages with Porterwings."
                image={banner}
            />
            <Breadcrumb />
            <SenderSteps
                // color="#E96421"
                // cardBg="#ffe5d5"
                cardOpacity={0.95}
                title={`I am a <b>Sender</b>`}
                subtitle="Simply follow these easy steps."

                steps={[
                    {
                        icon: icon1,
                        title: "Create Shipment Offer",
                        text: "List your shipment details or select from the list of existing traveler offers.",
                    },
                    {
                        icon: icon2,
                        title: "Accept Offer and Hand Package",
                        text: "Accept traveler offer and hand your package to first mile pick up or drop it at our center or hand it to traveler.",
                    },
                    {
                        icon: icon3,
                        title: "Confirm Delivery",
                        text: "Confirm a delivery to get the payment released to the traveller.",
                    },
                ]}

                ctaText="Get Started As Sender"
                ctaImage={btnBg}
                btnLink="#"
            />

            <BenefitsSection
                heroBg={bgbanner}

                title={`Benefits For <b>Senders</b>`}
                subtitle="Save up to 70% cost & time with our next gen. luggage sending"

                color="#1D426C"     // optional
                cardBg="#DFEEFF"    // optional

                items={[
                    {
                        id: "01",
                        title: "Quickest & Cost-Efficient Luggage Sending",
                        text: "We redefine the way you send luggage, offering the quickest and most cost-efficient experience possible. Say goodbye to expensive shipping fees.",
                        image: image1,
                    },
                    {
                        id: "02",
                        title: "Your Time Matters Swift & Timely Delivery",
                        text: "We understand the importance of timely delivery. Porterwings connects you with travelers who are ready to send your luggage swiftly and reliably. No more waiting for traditional shipping methods – experience fast and convenient delivery with Porterwings.",
                        image: image2,
                    },
                    {
                        id: "03",
                        title: "Send Anywhere Transparent Payments",
                        text: "Porterwings opens up new possibilities for senders. When you choose a bid, the transaction is completed securely using our custom Porterwings Token. It’s a streamlined process that puts you in control of your sending experience. Our platform connects you with travelers willing to help.",
                        image: image3,
                    },
                ]}
            />
            <CoverContent
                bgImage={bgsender}
                title="We Cover Your Back: Insurance and Security Assurance"
                description="Our comprehensive insurance coverage safeguards your luggage against any unforeseen events during the weight-sharing journey. In the rare instance of misplacement, Porterwing goes the extra mile—providing you with all the necessary details of the responsible user and offering dedicated support to navigate any legalities. Your peace of mind is our commitment; trust Porterwing for secure, reliable, and
                worry-free luggage sending."
            />

            <section className='md:py-16 py-10 md:w-[60%] mx-auto '>
                <Faqs faqData={faqData} heading={`Do You Have <b>Questions?</b>`} subtitle={`We have answers... Well, most of the times! <br> Below you’ll find answers to the most common questions, if you still can’t find the answer you’re looking for, just Contact us!`} />
            </section>
        </>
    )
}

export default page