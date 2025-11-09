import Image from "next/image";
import Link from "next/link";
import Testimonials from "./components/home/Testimonials";
import client1 from "@/app/images/home/client1.webp"
import BlogSlider from "./components/BlogSlider";
import Faqs from "./components/Faqs";
import HomeSlider from "./components/home/HomeSlider";
import homeImg from "@/app/images/home/banner-img.webp"
import Filter from "./components/home/Filter";
import { About, How, Sender, Traveller } from "./components/home/AboutHowTraveller";
import { Faq, Mobile, Why } from "./components/home/WhyMobileFaq";




export default function Home() {



  const testimonials = [
    {
      name: "Ayesha",
      profile: "Sender",
      description:
        "Was looking for such platform for a long time. Sent multiple documents. Looking forward to send many more.",
      image: client1,
    },
    {
      name: "Natalia",
      profile: "Traveler",
      description:
        "I recently used Porterwings to deliver a package and I was very pleased with the experience. The process was easy to use and the delivery was fast and secure. I would definitely recommend Porterwings to anyone looking for a reliable courier.",
      image: client1,
    },
    {
      name: "Ali",
      profile: "Traveler",
      description:
        "Happy to be a traveler. Sender was very friendly and provided all the necessary information. I was paid quick and would recommend Porterwings to anyone looking for a way to make extra income while travelling.",
      image: client1,
    },
    {
      name: "Ali",
      profile: "Traveler",
      description:
        "ExtraCard has become an essential part of my routine. I'm glad I found a product that supports my heart health so effectively.",
      image: client1,
    },
  ];

  // const blogs = [
  //   {
  //     image: blog1,
  //     title: "Boosting Your Immunity Naturally",
  //   },
  //   {
  //     image: blog1,
  //     title: "Sleep Better, Live Better: Natural Aids for Restful Nights",
  //   },
  //   {
  //     image: blog1,
  //     title: "Your Daily Dose of Wellness: Simple Ways to Incorporate Nutraceutical",
  //   },
  //   {
  //     image: blog1,
  //     title: "Discover Herbal Nutrition Benefits",
  //   },
  // ];




  return (
    <>
      <HomeSlider
        heading="Travel. Carry. Earn"
        description="Send your items quickly and affordably with
      trusted travellers."
        banner={homeImg}
      />
      <Filter />
      <About />
      <How />
      {/* <Sender /> */}
      <Traveller />

      <Testimonials testimonials={testimonials} />
      <Why />
      <Mobile />
      <Faq />
      {/* <BlogSlider blogs={blogs} /> */}


    </>
  );
}
