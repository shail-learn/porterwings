import Image from "next/image";

export default function HeroIntro({
    title,
    highlight,
    description,
    image
}) {
    return (
        <>
            <section className="bg-[#eaf3ff] pb-28 md:pb-40">
                <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center">

                    <h1 className="text-[#1D426C] text-3xl md:text-4xl mb-4 leading-tight">
                        {title}{" "}
                        <span className="font-bold text-[#17385b]">
                            {highlight}
                        </span>
                    </h1>

                    <div className="md:w-[60%] mx-auto">
                        <p className="leading-relaxed text-[#666666] text-base md:text-[17px]">
                            {description}
                        </p>
                    </div>

                </div>
            </section>

            <div className="w-[80%] mx-auto text-center -mt-40  md:-mt-50 pb-10">
                <div className="mt-8 w-full mx-auto max-w-4xl">
                    <Image
                        src={image}
                        alt="Hero"
                        className="w-full h-auto rounded-xl"
                        priority
                    />
                </div>
            </div>
        </>
    );
}
