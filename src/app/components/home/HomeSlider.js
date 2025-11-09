

"use client"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Image from "next/image";
import Link from "next/link";
import icon1 from "@/app/images/home/request-icon.svg"
import icon2 from "@/app/images/home/travel-icon.svg"




export default function HomeSlider({ heading, description, banner }) {


    return (
        <>
            <section className="bg-[#1D426C] pb-40 md:pb-40 center center contain bg-no-repeat home_banner" >
                <div className="max-w-7xl  mx-auto flex flex-col md:flex-row items-center justify-between px-5 2xl:px-0 pt-6 md:pt-16 gap-8 pb-6">

                    <div className="md:w-1/2 text-white md:order-0 order-2">
                        <h1 className="font-semibold text-4xl md:text-5xl lg:text-6xl" >{heading}</h1>
                        <p className="text-lg md:text-2xl font-medium pt-4 md:pt-6">{description}</p>

                        <div className="flex gap-2 md:gap-4 items-center mt-6 md:mt-10">
                            <Link href="#" className="bg-[#E96421] hover:bg-[#dd4c00] py-2 px-4 rounded-md transition duration-300 delay-75 md:w-[200px] text-center flex gap-2 items-center justify-center md:text-[17px] text-[15px]">
                                <Image src={icon1} className="h-7" alt="Requesting" /> I am Requesting
                            </Link>
                            <Link href="#" className="bg-[#E96421] hover:bg-[#dd4c00] py-2 px-4 rounded-md transition duration-300 delay-75 md:w-[200px] text-center flex gap-2 items-center justify-center md:text-[17px] text-[15px]">
                                <Image src={icon2} className="h-7" alt="Traveller" /> I am Traveller</Link>


                        </div>

                    </div>
                    <div className="md:w-1/2 md:order-0 order-1">
                        <Image src={banner} alt={heading} />
                    </div>
                </div>
            </section>
        </>
    );
}
