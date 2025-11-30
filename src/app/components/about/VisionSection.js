import Image from "next/image";

export default function VisionSection({
    title,
    tagline,
    description,
    image
}) {
    return (
        <section className="max-w-7xl mx-auto px-6 py-14 flex flex-wrap md:flex-nowrap gap-10 items-center">
            <div className="w-full md:w-[60%] md:order-1 order-2">
                <h2 className="text-[#1D426C] text-3xl md:text-4xl mb-4" dangerouslySetInnerHTML={{ __html: title }} />
                <p className="text-[#E96421] text-lg md:text-xl font-semibold mb-4 ">
                    {tagline}
                </p>
                <p className="leading-relaxed text-[#666666] text-base md:text-[17px]" dangerouslySetInnerHTML={{ __html: description }} />
            </div>
            <div className="w-full md:w-[40%] md:order-2 order-1">
                <Image
                    src={image}
                    alt="Vision"
                    width={400}
                    height={400}
                    className="rounded-3xl w-full h-auto object-cover"
                />
            </div>
        </section>
    );
}
