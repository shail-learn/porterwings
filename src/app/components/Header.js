"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiShoppingCart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import { PiSignInFill } from "react-icons/pi";
import { usePathname } from "next/navigation";

import logo from "@/app/images/logo.webp"

const menuItems = [
    { name: "About Us", url: "/about-us" },
    { name: "Sender", url: "/sender" },
    { name: "Traveller", url: "/traveller" },
    { name: "How it Works", url: "/how-it-works" },
    { name: "FAQs", url: "/faqs" },
    { name: "Contact", url: "/contact" },
];

export default function Header() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();


    return (
        <header className="w-full bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-5 2xl:px-0  py-3">
                <Link href="/" className="flex items-center">
                    <Image
                        src={logo}
                        alt="VMG Logo"
                        width={200}
                        height={86}
                        className="object-contain w-36 md:w-48"
                    />
                </Link>


                <nav className="hidden md:flex space-x-8 text-sm md:text-base items-center font-medium text-[#696969]">
                    {menuItems.map((item, idx) => (
                        <Link
                            key={idx}
                            href={item.url}
                            className={`relative font-medium transition-all duration-200
                         ${pathname === item.url
                                    ? "text-[#E96421] "
                                    : "text-[#696969] hover:text-[#1c4164]"
                                }`
                            }
                        >
                            {item.name}
                        </Link>
                    ))}
                    <Link
                        href="#"
                        className="hidden md:flex relative font-light gap-2 text-sm items-center bg-[#1D426C] text-white px-4 py-2 hover:bg-[#E96421] rounded-md transition duration-300 delay-75"
                    >
                        <PiSignInFill className="text-lg" /> <span className="-ml-1 font-medium"> Sign in</span>

                    </Link>
                </nav>


                <div className="md:hidden flex items-center space-x-5 ">
                    {/* Mobile Right Icons */}
                    <div className="md:hidden flex items-center space-x-4">
                        <Link
                            href="#"
                            className="flex md:hidden relative font-light gap-2 text-sm items-center bg-[#1D426C] text-white   px-2 md:px-4 py-1 md:py-2 hover:bg-[#E96421] rounded-md transition duration-300 delay-75"
                        >
                            <PiSignInFill className="text-lg" /> <span className="-ml-1 font-medium"> Sign in</span>

                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="text-3xl text-gray-800"
                        >
                            <FiMenu />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between px-4 py-3 border-b">
                    <h2 className="text-lg font-semibold">Menu</h2>
                    <button onClick={() => setSidebarOpen(false)} className="text-2xl">
                        <FiX />
                    </button>
                </div>

                <nav className="flex flex-col space-y-4 mt-6 px-6 text-gray-800 font-medium">
                    {menuItems.map((item, idx) => (
                        <Link
                            key={idx}
                            href={item.url}
                            onClick={() => setSidebarOpen(false)}
                            className={`relative font-medium transition-all duration-200
                     ${pathname === item.url
                                    ? "text-[#E96421] "
                                    : "text-[#696969] hover:text-[#1c4164]"
                                }`
                            }
                        >
                            {item.name}
                        </Link>


                    ))}
                </nav>
            </div>

            {/* Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black bg-opacity-40 z-40"
                />
            )}
        </header>
    );
}
