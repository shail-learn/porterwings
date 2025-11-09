"use client";
import Image from "next/image";
import blueIcon from "@/app/images/home/blue.svg"
import orangeIcon from "@/app/images/home/orange.svg"


export default function FeatureBlock({
    title,
    highlight,
    subtitle,
    image,
    listItems,
    buttonText,
    theme = "blue",
}) {

    const THEMES = {
        blue: {
            border: "border-[#1D426C]",
            bg: "bg-[#E9F2FF]",
            text: "text-[#1D426C]",
            button: "bg-[#1D426C] hover:bg-[#15395d]",
            icon: blueIcon,
        },
        orange: {
            border: "border-[#E96421]",
            bg: "bg-[#FEE9D9]",
            text: "text-[#E96421]",
            button: "bg-[#E96421] hover:bg-[#c86a22]",
            icon: orangeIcon,
        },
    };

    const STYLES = THEMES[theme];

    return (
        <div className={`border rounded-3xl p-4 lg:p-4 ${STYLES.border} flex flex-col`}>

            <div className="text-center">
                <h2 className="text-3xl md:text-4xl text-[#1D426C]">
                    For <span className="font-bold">{highlight}</span>
                </h2>
                <p className="text-[#666666] mt-2">{subtitle}</p>
            </div>

            <div className="flex justify-center my-2">
                <Image src={image} alt={title} width={300} height={300} className="object-contain" />
            </div>

            <div className={`${STYLES.bg} p-6 rounded-2xl space-y-4 flex-1`}>
                {listItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                        <Image src={STYLES.icon} alt="icon" width={20} height={20} />
                        <p className="text-black text-[15px]">{item}</p>
                    </div>
                ))}

                <div className="mt-6 flex justify-center">
                    <button className={`${STYLES.button} text-white px-6 py-2 rounded-md transition`}>
                        {buttonText}
                    </button>
                </div>
            </div>
        </div>
    );
}
