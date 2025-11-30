import React from 'react'
import Faqs from '../Faqs'
import Image from 'next/image';
import icon1 from "@/app/images/home/why1.svg"
import icon2 from "@/app/images/home/why2.svg"
import icon3 from "@/app/images/home/why3.svg"
import icon4 from "@/app/images/home/why4.svg"
import icon5 from "@/app/images/home/why5.svg"
import icon6 from "@/app/images/home/why6.svg"
import mobile from "@/app/images/home/mobile.webp"
import app1 from "@/app/images/home/app1.png"
import app2 from "@/app/images/home/app2.png"
import appBg from "@/app/images/home/app.webp"







export const Why = () => {
    const whyChooseData = [
        {
            icon: icon1,
            text: "Easy to Use & Simple to Operate",
        },
        {
            icon: icon2,
            text: "Secure & Safe Package Delivery",
        },
        {
            icon: icon3,
            text: "Verified Travelers & No Worries",
        },
        {
            icon: icon4,
            text: "Affordable Delivery Charges",
        },
        {
            icon: icon5,
            text: "Hefty Earning for Travelers",
        },
        {
            icon: icon6,
            text: "Hassle-Free & Multiple Payment Options",
        },
    ];
    return (
        <>
            <section className="max-w-7xl w-full mx-auto px-5 2xl:px-0 py-12 md:py-16">
                <div className="text-center mb-10">
                    <h2 className="text-center text-[#1D426C] text-3xl md:text-4xl">
                        Why Choose <b>Porterwings?</b>
                    </h2>
                    <p className="text-[#666666] mt-3 max-w-2xl mx-auto">
                        One platform. One trusted traveler. One simple fee. One smart way to ship.
                        Connect with trusted travelers heading your way. Save money, send faster.
                    </p>
                </div>

                <div className="container mx-auto   grid gap-4 md:gap-6 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3">
                    {whyChooseData.map((item, index) => (
                        <div
                            key={index}
                            className="bg-[#1D426C] rounded-xl p-5 flex  gap-4 items-center md:flex-nowrap flex-wrap flex-col md:flex-row"
                        >
                            <div className="shrink-0 w-16 h-16 bg-white rounded-full flex items-center justify-center">
                                <Image
                                    src={item.icon}
                                    alt={item.text}
                                    width={30}
                                    height={30}
                                    className="object-contain"
                                />
                            </div>

                            <p className="text-white text-[15px] md:text-[16px] leading-normal md:text-left text-center">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}


export const Mobile = () => {
    return (
        <>
            <section className="py-16 md:pt-12 pt-6">
                <div className="  w-full mx-auto px-5 2xl:px-0">

                    <div className="flex flex-col-reverse lg:flex-row items-center gap-0">

                        {/* LEFT SIDE CONTENT */}
                        <div className="w-full lg:w-1/2 md:rounded-tr-4xl md:rounded-br-4xl rounded-tl-4xl rounded-tr-4xl p-8 py-10 md:py-16! lg:p-12 text-white relative overflow-hidden "
                            style={{
                                backgroundImage: `url(${appBg.src})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center"
                            }}
                        >
                            <div className='md:w-[75%] mx-auto'>
                                <h2 className="text-white text-3xl md:text-4xl mb-4">
                                    Coming Soon <b>Mobile App</b>
                                </h2>
                                <p className="mt-3 md:mt-6 text-gray-200 max-w-md">
                                    Download Porterwings app and start disrupting the cross-border shipping method!
                                </p>
                                <div className="flex flex-wrap gap-4 mt-6 md:mt-8">
                                    <Image
                                        src={app1}
                                        alt="Download on App Store"
                                        width={160}
                                        height={50}
                                        className="cursor-pointer"
                                    />
                                    <Image
                                        src={app2}
                                        alt="Get it on Google Play"
                                        width={160}
                                        height={50}
                                        className="cursor-pointer"
                                    />
                                </div>
                            </div>


                        </div>

                        {/* RIGHT SIDE IMAGE */}
                        <div className="w-full lg:w-1/2 flex justify-center bg-[#DFEEFF] relative ">
                            <div className='absolute -z-10 -left-20 top-0 h-full w-20 bg-[#DFEEFF] rounded-tl-4xl rounded-bl-4xl ' ></div>
                            <Image
                                src={mobile}
                                alt="Mobile App Preview"
                                width={450}
                                height={450}
                                className="object-contain drop-shadow-xl"
                            />
                        </div>

                    </div>

                </div>
            </section>

        </>
    )
}



export const Faq = () => {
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
            <section className='pb-6 md:pb-10 md:w-[60%] mx-auto '>
                <Faqs faqData={faqData} heading={`Frequently <b>Asked Questions</b>`} subtitle={`Here are some common questions about Porterwings.`} />
            </section>
        </>
    )
}
