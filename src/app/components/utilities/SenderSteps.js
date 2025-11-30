import Image from "next/image";
import Link from "next/link";

export default function SenderSteps({
    title = "I am a Sender",
    subtitle = "Simply follow these easy steps.",
    color = "#1D426C",
    cardBg = "#EAF2FB",
    shadow1 = "1px 2px 4px 0px #00000030",
    cardOpacity = 1,
    steps = [],
    ctaText = "Get Started As Sender",
    ctaImage,
    btnLink
}) {

    return (
        <section className="py-16">
            <div className="max-w-7xl mx-auto px-5 2xl:px-0 text-center">
                <div
                    className="inline-block px-10 py-3 rounded-lg text-white text-xl md:text-2xl"
                    style={{ backgroundColor: color }}
                    dangerouslySetInnerHTML={{ __html: title }} />

                <p className="mt-6 text-black md:text-[17px] text-base">{subtitle}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

                    {steps.map((step, i) => (
                        <div
                            key={i}
                            className="rounded-2xl p-8 "
                            style={{
                                backgroundColor: cardBg,
                                opacity: cardOpacity,
                                boxShadow: shadow1
                            }}
                        >

                            <div
                                className="icon_circle p-5 rounded-full   bg-white flex items-center justify-center mx-auto "
                                style={{ boxShadow: '0px 6px 6px 0px #00000033' }}
                            >
                                <Image className="w-full h-full object-contain" src={step.icon} alt={step.title} width={40} height={40} />
                            </div>

                            <h3
                                className="pt-8 pb-4 font-semibold text-lg md:text-xl mx-auto w-[80%]"
                                style={{ color: color }}
                            >
                                {step.title}
                            </h3>

                            <p className="mt-2 text-[15px] text-black">
                                {step.text}
                            </p>

                        </div>
                    ))}
                </div>

                {ctaImage && (
                    <div className="mt-12 md:mt-16 relative rounded-xl overflow-hidden max-w-lg mx-auto">
                        <Image
                            src={ctaImage}
                            alt="CTA"
                            width={300}
                            height={300}
                            className="w-full h-[150px] object-cover"
                        />

                        <Link href={btnLink}
                            className="absolute inset-0 m-auto h-fit px-6 py-2 rounded-lg font-semibold w-fit bg-[#FFFFFFD1] hover:bg-white"
                            style={{ color: color }}
                        >
                            {ctaText}
                        </Link>
                    </div>
                )}

            </div>
        </section>
    );
}
