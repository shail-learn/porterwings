import Image from "next/image";

export default function MissionSection({
    title,
    description,
    leftImage,
    bgImage
}) {
    return (
        <>
            <section
                className="relative rounded-4xl overflow-hidden max-w-7xl md:mx-auto  mx-5 2xl:px-0"
                style={{ backgroundImage: `url(${bgImage.src})` }}
            >
                <div className="bg-[#1f466e]/85 w-full ">

                    <div className=" flex flex-col md:flex-row items-center px-6 py-10 lg:py-0 gap-8">

                        <div className="w-full md:[40%]">
                            <Image
                                src={leftImage}
                                alt="Mission"
                                className="w-full max-w-sm mx-auto"
                            />
                        </div>

                        {/* Content */}
                        <div className="w-full md:[60%] text-white text-center">
                            <h2 className="  text-white text-3xl md:text-4xl  mb-4" dangerouslySetInnerHTML={{ __html: title }} />
                            <p className="leading-relaxed text-base md:text-[17px]">{description}</p>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
