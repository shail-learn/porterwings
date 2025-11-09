"use client";
import Image from "next/image";
import { useState } from "react";
import search_icon from "@/app/images/home/search-icon.svg"
import fly_icon from "@/app/images/home/flight-icon.svg"
import date_icon from "@/app/images/home/date-icon.svg"




export default function SearchBar({ onSearch }) {
    const [filters, setFilters] = useState({
        from: "",
        to: "",
        date: "",
    });

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(filters);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-wrap items-center justify-center gap-3 bg-white shadow-sm p-4 rounded-xl w-full max-w-7xl"
        >
            <div className="w-full md:w-[25%] md:flex-1 rounded-md bg-[#EDEDED] relative">
                <Image src={fly_icon} alt="serach" width={22} height={22} className="absolute -translate-y-1/2 left-2 top-1/2" />
                <input
                    type="text"
                    name="from"
                    placeholder="Departure From"
                    value={filters.from}
                    onChange={handleChange}
                    className="p-3 pl-10 font-medium focus:outline-none w-full md:text-[17px] text-[15px]"
                />
            </div>
            <div className="w-full md:w-[25%] md:flex-1 rounded-md bg-[#EDEDED] relative">
                <Image src={fly_icon} alt="serach" width={22} height={22} className="absolute -translate-y-1/2 left-2 top-1/2" />

                <input
                    type="text"
                    name="to"
                    placeholder="Arrival To"
                    value={filters.to}
                    onChange={handleChange}
                    className="p-3 font-medium pl-10 focus:outline-none w-full md:text-[17px] text-[15px]"
                />
            </div>
            <div className="w-full md:w-[25%] md:flex-1 rounded-md bg-[#EDEDED] relative">
                <Image src={date_icon} alt="serach" width={22} height={22} className="absolute -translate-y-1/2 left-2 top-1/2" />

                <input
                    type="date"
                    name="date"
                    value={filters.date}
                    onChange={handleChange}
                    className="p-3 font-medium pl-10 focus:outline-none w-full md:text-[17px] text-[15px]"
                />
            </div>
            <button
                type="submit"
                className="bg-[#F1683A] text-white flex justify-center gap-4 px-6 py-3 md:w-[180px] rounded-lg hover:bg-[#e45d2e]"
            >
                <Image src={search_icon} alt="serach" width={22} height={22} className="scale-125" /> Search
            </button>
        </form>
    );
}
