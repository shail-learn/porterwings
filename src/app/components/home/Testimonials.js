"use client"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import TestimonialCard from "@/app/components/TestimonialCard";
import testBg from '@/app/images/home/testimonial.webp'



export default function Testimonials({

    subtitle = "It's the fast and friendly way to shiping the globe and make money traveling.",
    testimonials = [],
}) {


    return (
        <>
            <section className="  py-10 md:pb-50 pb-40"
                style={{
                    backgroundImage: `url(${testBg.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >
                <div className="max-w-7xl w-full mx-auto px-5 2xl:px-0   text-center">
                    <h2 className="text-white text-3xl md:text-4xl mb-4">
                        Our Users <b>Love Porterwings</b>
                    </h2>
                    <p className="text-white mb-0 md:mb-4">{subtitle}</p>
                </div>
            </section>

            <div className="relative max-w-7xl w-full mx-auto px-5 2xl:px-0 -mt-40  md:-mt-50">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation={false}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}

                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3, spaceBetween: 40 },
                    }}
                    className="slider_3d black_arrow outer_arrow  py-10!  px-0!"
                >
                    {testimonials.map((t, i) => (
                        <SwiperSlide key={i}>
                            <TestimonialCard
                                name={t.name}
                                profile={t.profile}
                                description={t.description}
                                image={t.image}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </>
    );
}
