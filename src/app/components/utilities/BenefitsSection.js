import Image from "next/image";
import plan_away from "@/app/images/home/about-plan.svg"
export default function BenefitsSection({
    title = "Benefits For Senders",
    subtitle = "Save up to 70% cost & time with our next gen luggage sending",
    heroBg,
    items = [],
    color = "#1D426C",
    cardBg = "#DFEEFF",
}) {
    const [item1, item2, item3] = items;
    return (
        <section className="relative">
            <div
                className="relative md:pt-20 md:pb-48 pt-16 pb-24 text-white flex items-center justify-center bg-fixed"
                style={{
                    backgroundImage: `url(${heroBg.src})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                }}
            >

                <div
                    className="absolute inset-0"
                    style={{ backgroundColor: '#1D426C', opacity: 0.75 }}
                ></div>

                <div className="relative text-center px-6">
                    <h2 className="text-white text-3xl md:text-4xl mb-4" dangerouslySetInnerHTML={{ __html: title }} />


                    <p className="mt-2 opacity-90 text-[15px] md:text-base">
                        {subtitle}
                    </p>
                </div>
            </div>


            <div className="max-w-7xl md:w-[70%] mx-auto px-5 2xl:px-0 py-16 gap-16  -mt-22!">

                {/* ===== Left Side ===== */}
                <div className="space-y-16">

                    {/* Item 1 */}
                    {item1 && (
                        <div className="relative flex md:flex-nowrap gap-6 md:gap-4 flex-wrap">
                            <div className="w-full md:w-1/2 -mt-10 md:-mt-20">
                                <div className="  p-6 md:p-8! py-12 rounded-2xl  shadow-xl"
                                    style={{ backgroundColor: cardBg }}
                                >
                                    <div className="w-9 h-9 text-lg font-semibold rounded-md flex items-center justify-center"
                                        style={{ backgroundColor: "#fff", color: color }}
                                    >
                                        {item1.id}
                                    </div>

                                    <h3 className="mt-3 text-xl md:text-2xl font-semibold" style={{ color }}>
                                        {item1.title}
                                    </h3>

                                    <p className="text-base md:text-[17px] mt-2 text-black">{item1.text}</p>
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 md:mt-16">
                                <Image src={item1.image} alt={item1.title} width={500} height={340} className="rounded-3xl w-full" />
                            </div>

                        </div>
                    )}

                    {/* Item 2 */}
                    {item2 && (
                        <div className="relative flex md:flex-nowrap gap-6 md:gap-4 flex-wrap">
                            <div className="w-full md:w-1/2 md:-mt-28 order-2 md:order-0">
                                <Image src={item2.image} alt={item2.title} width={500} height={340} className="rounded-3xl w-full" />
                            </div>
                            <div className="w-full md:w-1/2 self-end md:mt-20 md:-ml-20 order-1 md:order-0">
                                <div className="  p-6 md:p-8! py-12 rounded-2xl  shadow-xl"
                                    style={{ backgroundColor: cardBg }}
                                >
                                    <div className="w-9 h-9 text-lg font-semibold rounded-md flex items-center justify-center"
                                        style={{ backgroundColor: "#fff", color: color }}
                                    >
                                        {item2.id}
                                    </div>

                                    <h3 className="mt-3 text-xl md:text-2xl font-semibold" style={{ color }}>
                                        {item2.title}
                                    </h3>

                                    <p className="text-base md:text-[17px] mt-2 text-black">{item2.text}</p>
                                </div>
                            </div>


                        </div>
                    )}

                </div>

                {/* ===== Right Side ===== */}
                <div className="mt-16 md:mt-10">

                    {item3 && (
                        <div className="relative flex md:flex-nowrap gap-6 md:gap-4 flex-wrap">
                            <div className="w-full md:w-1/2  z-10 relative">
                                <div className="p-6 md:p-8! py-12 rounded-2xl  shadow-xl"
                                    style={{ backgroundColor: cardBg }}
                                >
                                    <div className="w-9 h-9 text-lg font-semibold rounded-md flex items-center justify-center"
                                        style={{ backgroundColor: "#fff", color: color }}
                                    >
                                        {item3.id}
                                    </div>

                                    <h3 className="mt-3 text-xl md:text-2xl font-semibold" style={{ color }}>
                                        {item3.title}
                                    </h3>

                                    <p className="text-base md:text-[17px] mt-2 text-black">{item3.text}</p>
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 md:mt-30! md:-ml-20">
                                <Image src={item3.image} alt={item3.title} width={500} height={340} className="rounded-3xl w-full" />
                            </div>

                        </div>
                    )}

                </div>

            </div>

            <Image src={plan_away} alt='plan' className='w-full absolute top-1/2 left-0 -z-10' />
        </section>
    );
}
