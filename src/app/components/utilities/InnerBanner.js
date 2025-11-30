import Image from "next/image";

export default function InnerBanner({ title, description, image }) {
    return (


        <section className=" relative w-full h-[200px] sm:h-[380px] md:h-[420px] bg-center bg-cover flex items-center justify-start"
            style={{ backgroundImage: `url(${image.src})` }}
        >

            {/* <Image
                src={image}
                alt={title}
                fill
                priority
                className="object-cover w-full"
            /> */}


            <div className="absolute inset-0 bg-[#1D426C]/80"></div>

            <div className="w-full">
                <div className="text-left max-w-7xl mx-auto px-5 2xl:px-0 text-white relative">
                    <h1 className="font-semibold text-4xl md:text-5xl lg:text-6xl mb-2">
                        {title}
                    </h1>

                    <p className="max-w-xl text-sm md:text-lg opacity-90">
                        {description}
                    </p>
                </div>
            </div>

        </section>
    );
}
