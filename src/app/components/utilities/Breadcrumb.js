"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { VscHome } from "react-icons/vsc";


export default function Breadcrumb() {
    const pathname = usePathname();

    // Get last part of URL
    const currentPage = pathname.split("/").filter(Boolean).pop();

    // Convert slug to readable text
    const pageName = currentPage
        ?.replace(/-/g, " ")
        ?.replace(/^\w/, (c) => c.toUpperCase());

    return (
        <div className="bg-[#FFF0E8] py-4">
            <div className="max-w-7xl mx-auto px-6 flex items-center gap-2 text-[#204D7A] font-medium text-sm">

                <Link href="/" className="flex text-xl items-center gap-1 hover:text-[#E96421]">
                    <VscHome />
                </Link>

                <span className="mx-1">/</span>

                <span className="capitalize">{pageName}</span>
            </div>
        </div>
    );
}
