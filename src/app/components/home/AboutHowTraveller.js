import Image from 'next/image'
import React from 'react'
import plan_away from "@/app/images/home/about-plan.svg"
import howBg from "@/app/images/home/how.webp"
import icon1 from "@/app/images/home/icon1.svg"
import icon2 from "@/app/images/home/icon2.svg"
import icon3 from "@/app/images/home/icon3.svg"
import FeatureBlock from '../FeatureBlock'
import senderImg from '@/app/images/home/sender.webp'
import travellerImg from '@/app/images/home/traveller.webp'





export const About = () => {

  const description = `Our courier platform empowers travelers to earn securely while helping senders save and ship their packages in no time. It’s faster than traditional logistics systems and one of the safest ways to get your packages delivered exactly where they need to go.
   <br><br>
  Porterwings is a reliable all-in-one platform that allows you to securely send items with trusted travelers worldwide — faster and more affordably than traditional couriers.
  <br><br>
  Join a global community of people who make connections happen Travel, Carry, Earn.
  <br><br>
  Send parcels or documents to loved ones, link up with travelers looking to make their journeys more rewarding, and share your culture across the world.`
  return (
    <>
      <div className='pt-10'>
        <Image src={plan_away} alt='plan' className='w-full' />

      </div>
      <section className='max-w-7xl w-full mx-auto px-5 2xl:px-0'>
        <div className='md:w-2/3 mx-auto'>
          <h2 className='text-center text-[#1D426C] text-3xl md:text-4xl md:-mt-50'>About <b>Porterwings</b></h2>
          <p className='text-center text-black py-10 md:pb-20 md:text-[17px] md:mt-0 -mt-4' dangerouslySetInnerHTML={{ __html: description }} />
        </div>
      </section>
    </>
  )
}

export const How = () => {
  const description = "Travelers share their available luggage space, destination, and travel dates. Senders post their delivery requests, travelers choose the most suitable offer, and payments are processed securely."
  const steps = [
    {
      id: 1,
      icon: icon1,
      title: "List Your Trip",
      desc: "Add your travel dates and available luggage space."
    },
    {
      id: 2,
      icon: icon2,
      title: "Get Matched",
      desc: "A sender connects with you to send an item safely."
    },
    {
      id: 3,
      icon: icon3,
      title: "Deliver",
      desc: "Confirm the delivery and earn safely."
    }
  ];
  return (
    <>
      <section style={{
        backgroundImage: `url(${howBg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}>
        <div className='max-w-7xl w-full mx-auto px-5 2xl:px-0 py-10 pb-14'>
          <h2 className='text-center text-white text-3xl md:text-4xl '>About <b>Porterwings</b></h2>
          <p className='md:w-[80%] mx-auto text-white text-center py-4'>{description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-16 mt-4 md:mt-6">
            {steps.map((item) => (
              <div
                key={item.id}
                className="bg-white shadow-md rounded-xl p-6 py-10 text-center hover:shadow-lg transition"
              >
                <div className="flex justify-center mb-4">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={60}
                    height={60}
                    className='h-12  md:h-14 object-contain'
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2 md:mb-3 text-[#1D426C] md:text-2xl">{item.title}</h3>
                <p className="text-black text-[15px] md:w-[60%] mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}




export const Traveller = () => {
  return (
    <>

      <section className='max-w-7xl w-full mx-auto px-5 2xl:px-0 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <FeatureBlock
            title="Sender"
            highlight="Sender"
            subtitle="Send items anywhere, anytime!"
            image={senderImg}
            theme="blue"
            buttonText="Get Started As Sender"
            listItems={[
              "Send your item quickly.",
              "Interact with other people.",
              "Save money when sending.",
              "Avoid routines and delayed deliveries.",
              "Shorten distances with your loved ones."
            ]}
          />
          <FeatureBlock
            title="Traveller"
            highlight="Traveller"
            subtitle="A more rewarding way to travel!"
            image={travellerImg}
            theme="orange"
            buttonText="Get Started As Traveller"
            listItems={[
              "Confirm the delivery and earn safely.",
              "Earn money while traveling.",
              "Contribute to the community.",
              "Share your culture and socialize.",
              "Take advantage of your extra luggage."
            ]}
          />
        </div>

      </section>
    </>
  )
}
