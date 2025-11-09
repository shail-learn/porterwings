import Image from "next/image";
import pattern from "@/app/images/home/card-pattern.webp"
import fly_icon from "@/app/images/home/flight-icon.svg"
import date_icon from "@/app/images/home/date-icon.svg"
import weight_icon from "@/app/images/home/weight-icon1.svg"



export default function TravelerCard({ traveler }) {
    return (
        <div className="rounded-3xl  w-full p-5 flex flex-col items-center"
            style={{
                backgroundImage: `url(${pattern.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}
        >
            <div className="flex gap-4 justify-start w-full mb-2 items-center">
                <Image
                    src={traveler.image}
                    alt={traveler.name}
                    width={120}
                    height={120}
                    className="w-20 h-20 rounded-xl mb-3 object-cover"
                />
                <div>
                    <h2 className="text-lg md:text-xl font-bold text-[#1D426C] mb-1">{traveler.name}</h2>
                    <p className="text-black font-medium text-xs md:text-sm mb-3">Created {traveler.created}</p>
                </div>
            </div>
            <div className="text-left w-full text-sm space-y-3 mb-6">
                <p className="flex gap-3 md:text-base font-medium">
                    <span className="bg-white rounded-full p-2 min-w-8 min-h-8 w-8 h-8 flex items-center justify-center">
                        <Image src={fly_icon} width={16} height={16} alt="from" />
                    </span>
                    <span className="flex gap-1"><b>From:</b> {traveler.from}</span></p>

                <p className="flex gap-3 md:text-base font-medium">
                    <span className="bg-white rounded-full p-2 min-w-8 min-h-8 w-8 h-8 flex items-center justify-center">
                        <Image src={fly_icon} width={16} height={16} alt="from" /></span>
                    <span className="flex gap-1"><b>To:</b> {traveler.to}</span></p>

                <p className="flex gap-3 md:text-base font-medium">
                    <span className="bg-white rounded-full p-2 min-w-8 min-h-8 w-8 h-8 flex items-center justify-center">
                        <Image src={date_icon} width={16} height={16} alt="from" /></span>
                    <span className="flex gap-1"><b>Travel Date:</b> {traveler.date}</span></p>

                <p className="flex gap-3 md:text-base font-medium">
                    <span className="bg-white rounded-full p-2 min-w-8 min-h-8 w-8 h-8 flex items-center justify-center">
                        <Image src={weight_icon} width={12} height={12} alt="from" /></span>
                    <span className="flex gap-1"><b>Max Weight:</b> {traveler.weight} kg</span></p>


            </div>

            <button className="bg-[#E96421] text-white font-semibold mt-2 mb-3 px-7 py-2 rounded-md hover:bg-[#e45d2e]">
                Offer A Parcel
            </button>
        </div>
    );
}
