"use client";
import Image from "next/image";
import React, { useState } from "react";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import { IoCaretDownSharp, IoCaretUpSharp } from "react-icons/io5";
import icon from "@/app/images/home/arrow.svg"


// ✅ Collapsible Section Component
const CollapsibleSection = ({ title, children, isOpen, onToggle }) => {
    return (
        <div
            className={`mb-4 border transition-all duration-300 rounded cursor-pointer ${isOpen
                ? "active-collapse bg-[#DFEEFF] border-[#EAF4D6]"
                : "border-gray-200 bg-[#DFEEFF]"
                }`}
            onClick={onToggle}
        >
            <button
                className="flex justify-between cursor-pointer items-center w-full p-4 md:p-4 text-left focus:outline-none"
            >
                <span
                    className={`text-base md:text-lg flex gap-4 transition-all text-black duration-200 ${isOpen ? "font-medium" : "font-medium"
                        }`}
                >
                    <Image src={icon} alt="arrow" width={20} height={20} />{title}
                </span>
                {isOpen ? (
                    <IoCaretUpSharp className="text-xl! transition-transform duration-200" />
                ) : (
                    <IoCaretDownSharp className="text-xl! transition-transform duration-200" />
                )}
            </button>

            {isOpen && <div className="md:p-6 p-4 -mt-2 md:-mt-4 pb-5 md:pb-7 pt-0 md:text-base text-[15px] ">{children}</div>}
        </div>
    );
};

// ✅ Wellness FAQ Component (Parent)
const Faqs = ({ faqData, heading, subtitle }) => {
    const [activeIndex, setActiveIndex] = useState(null);

    const handleToggle = (index) => {
        // If the clicked section is already open, close it; otherwise open the new one
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="max-w-7xl mx-auto px-5 2xl:px-0  relative">
            <h2 className="text-center text-[#1D426C] text-3xl md:text-4xl" dangerouslySetInnerHTML={{ __html: heading }} />

            <p className="text-[#666666] mt-3 max-w-2xl mx-auto text-[15px] md:text-[17px] text-center pt-4 mb-8" dangerouslySetInnerHTML={{ __html: subtitle }} />

            {faqData.map((item, index) => (
                <CollapsibleSection
                    key={index}
                    title={item.question}
                    isOpen={activeIndex === index}
                    onToggle={() => handleToggle(index)}
                >
                    <p>{item.answer}</p>
                </CollapsibleSection>
            ))}
        </section>
    );
};

export default Faqs;
