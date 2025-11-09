"use client";
import React from "react";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import { RxCrossCircled } from "react-icons/rx";


import Link from "next/link";
import logo from "@/app/images/logo.webp"
import Image from "next/image";

const Footer = () => {
    const socialLinks = [
        { icon: FaFacebookF, url: "https://facebook.com" },
        { icon: RxCrossCircled, url: "https://x.com" },
        { icon: FaInstagram, url: "https://instagram.com" },
        { icon: FaLinkedinIn, url: "https://linkedin.com" },
        { icon: FaYoutube, url: "https://youtube.com" },
    ];


    return (
        <>
            <section className="overflow-hidden  mt-10">
                <div className="max-w-7xl w-full mx-auto px-5 2xl:px-0">

                    <div className="flex flex-col lg:flex-row gap-10 items-center">

                        <div className="w-full lg:w-1/2 space-y-4 relative md:pt-24 md:pb-24 pt-40 pb-10 md:order-0 order-2 md:mt-0 -mt-40">
                            <div className="bg-[#FFF0E8] absolute -left-40 w-[160%] h-full -z-10 top-0 rounded-tr-4xl rounded-br-4xl"></div>
                            <h2 className="text-3xl md:text-4xl font-semibold text-[#1D426C]">Contact Us</h2>
                            <p className="text-[#666666] max-w-md text-[15px] md:text-[17px]">
                                Need to get in touch with us? Either fill out the form with your inquiry
                                or find below our customer service department email address.
                            </p>

                            <p className="text-[#1D426C] font-medium text-[15px] md:text-[17px]">info@porterwings.com</p>
                            <p className="text-[#1D426C] font-medium text-[15px] md:text-[17px]">+91 97209 69583</p>

                            <div className="flex gap-3 pt-4">
                                {socialLinks.map((item, i) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={i}
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 bg-[#1D426C] text-white rounded-sm hover:bg-[#16385A] transition"
                                        >
                                            <Icon size={18} />
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        {/* FORM PART stays same */}
                        <div className="w-full lg:w-1/2 bg-[#1D426C] rounded-3xl p-8 md:order-0 order-1">
                            <form className="space-y-5">
                                <input
                                    type="text"
                                    placeholder="Enter Your Name*"
                                    className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/60 text-white placeholder-white outline-none"
                                />
                                <input
                                    type="email"
                                    placeholder="Enter Your Email Address*"
                                    className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/60 text-white placeholder-white outline-none"
                                />
                                <textarea
                                    placeholder="Message*"
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg bg-transparent border border-white/60 text-white placeholder-white outline-none"
                                ></textarea>
                                <div className="text-center">
                                    <button
                                        type="submit"
                                        className="bg-[#E96421] w-[200px] mx-auto text-center text-white py-3 rounded-full hover:bg-orange-600 transition font-medium"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </form>
                        </div>

                    </div>
                </div>
            </section>

            <main className="bg-[#1D426C] mt-6 md:mt-10">
                <div className="max-w-7xl w-full mx-auto px-5 2xl:px-0">
                    <div className="  text-white py-4 px-4 flex flex-col md:flex-row justify-between items-center rounded-lg">
                        <p className="text-sm">© 2025 Porterwing. All Rights Reserved.</p>

                        <div className="flex gap-6 mt-2 md:mt-0 text-sm">
                            <a href="#" className="hover:underline">Terms and Conditions</a>
                            <a href="#" className="hover:underline">Privacy Policy</a>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default Footer;
