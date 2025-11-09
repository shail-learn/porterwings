// components/TestimonialCard.js
import Image from "next/image";
import { VscQuote } from "react-icons/vsc";


export default function TestimonialCard({ name, description, image, profile }) {
    return (
        <div className="bg-[#DFEEFF] rounded-2xl p-6 card_testi  text-center ">
            <div className="w-[90%]  mx-auto">
                <div className="flex items-center justify-center min-h-10 min-w-10 w-10 h-10 mx-auto bg-white rounded-full mb-6">
                    <VscQuote className="text-2xl text-[#E96421] " />
                </div>
                <p className="text-black mb-4 text-[15px] md:text-[17px] h-[170px] md:h-[200px]">{description}</p>
                <div className="flex flex-col items-center">
                    {/* <Image
                        src={image}
                        alt={name}
                        className="w-16 h-16 rounded-full object-cover mb-2"
                        width={100}
                        height={100}
                    /> */}
                    <h3 className="text-[15px] md:text-[17px] text-gray-900 w-full p-2 tracking-wide bg-white rounded-3xl flex gap-1 justify-center items-center">
                        <span className="text-[#E96421] font-semibold">{name} </span> {profile}
                    </h3>
                </div>
            </div>

        </div>
    );
}
