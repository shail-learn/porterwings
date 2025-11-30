import React from 'react'
import InnerBanner from '../components/utilities/InnerBanner'
import Breadcrumb from '../components/utilities/Breadcrumb'
import banner from "@/app/images/traveller/faq-banner.webp"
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
                title="Frequently Asked Questions"
                description="Here are some common questions about Porterwing."
                image={banner}
            />
            <Breadcrumb />

            <section className='md:py-16 py-10 md:w-[60%] mx-auto '>
                <Faqs faqData={faqData} heading={`Do You Have <b>Questions?</b>`} subtitle={`We have answers... Well, most of the times! <br> Below you’ll find answers to the most common questions, if you still can’t find the answer you’re looking for, just Contact us!`} />
            </section>
        </>
    )
}

export default page