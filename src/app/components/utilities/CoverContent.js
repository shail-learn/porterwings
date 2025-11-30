export default function CoverContent({
    title,
    description,
    bgImage
}) {
    return (
        <section
            className="relative bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url(${bgImage.src})` }}
        >

            {/* Overlay */}
            <div className="bg-[#16385f]/65">

                <div className="max-w-7xl mx-auto px-5 2xl:px-0 md:py-20 py-14 grid grid-cols-1 md:grid-cols-[1.1fr_30px_1fr] gap-6 items-center">

                    {/* Left Title */}
                    <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight">
                        {title}
                    </h2>

                    {/* Divider */}
                    <div className="md:flex block justify-center">
                        <div className="md:w-0.5 h-0.5   md:h-[150px] bg-white/70"></div>
                    </div>

                    {/* Right Description */}
                    <p className="text-white/90 text-[15px] md:text-base leading-relaxed">
                        {description}
                    </p>

                </div>

            </div>
        </section>
    );
}
