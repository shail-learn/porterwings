"use client";
import { useState } from "react";
import SearchBar from "../SearchBar";
import TravelerCard from "../TravelerCard";
import profile from "@/app/images/home/member.webp"


export default function Filter() {
    const [results, setResults] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [visibleCount, setVisibleCount] = useState(3);

    const travelers = [
        {
            id: 1,
            name: "Najam Hashmi",
            created: "11 hours ago",
            from: "DEL, Delhi Airport India",
            to: "DXB, Dubai International, United Arab Emirates",
            date: "2025-11-03",
            weight: 10,
            image: profile,
        },
        {
            id: 2,
            name: "Najam Hashmi",
            created: "11 hours ago",
            from: "DEL, Delhi Airport India",
            to: "DXB, Dubai International, United Arab Emirates",
            date: "2025-11-03",
            weight: 10,
            image: profile,
        },
        {
            id: 3,
            name: "Najam Hashmi",
            created: "11 hours ago",
            from: "DEL, Delhi Airport India",
            to: "DXB, Dubai International, United Arab Emirates",
            date: "2025-11-03",
            weight: 10,
            image: profile,
        },
        {
            id: 4,
            name: "Najam Hashmi",
            created: "11 hours ago",
            from: "DEL, Delhi Airport India",
            to: "DXB, Dubai International, United Arab Emirates",
            date: "2025-11-03",
            weight: 10,
            image: profile,
        },
        {
            id: 5,
            name: "Najam Hashmi",
            created: "11 hours ago",
            from: "DEL, Delhi Airport India",
            to: "DXB, Dubai International, United Arab Emirates",
            date: "2025-11-03",
            weight: 10,
            image: profile,
        },
        {
            id: 6,
            name: "Najam Hashmi",
            created: "11 hours ago",
            from: "DEL, Delhi Airport India",
            to: "DXB, Dubai International, United Arab Emirates",
            date: "2025-11-03",
            weight: 10,
            image: profile,
        },
        {
            id: 7,
            name: "Najam Hashmi",
            created: "11 hours ago",
            from: "DEL, Delhi Airport India",
            to: "DXB, Dubai International, United Arab Emirates",
            date: "2025-11-03",
            weight: 10,
            image: profile,
        },
    ];

    const handleSearch = (filters) => {
        setHasSearched(true);
        setVisibleCount(3); // reset visible limit on every search

        const filtered = travelers.filter(
            (t) =>
                (!filters.from ||
                    t.from.toLowerCase().includes(filters.from.toLowerCase())) &&
                (!filters.to ||
                    t.to.toLowerCase().includes(filters.to.toLowerCase())) &&
                (!filters.date || t.date === filters.date)
        );

        setResults(filtered);
    };

    // Load More Function
    const handleShowMore = () => {
        setVisibleCount((prev) => prev + 3);
    };

    return (
        <main className=" flex flex-col items-center pb-10 px-4 -mt-30 md:-mt-26">
            <SearchBar onSearch={handleSearch} />

            {hasSearched && (
                <>
                    <section className="max-w-7xl w-full mx-auto px-5 2xl:px-0">
                        <div className="mt-10 grid md:pt-10  md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 justify-center w-full">
                            {results.length > 0 ? (
                                results.slice(0, visibleCount).map((traveler) => (
                                    <TravelerCard key={traveler.id} traveler={traveler} />
                                ))
                            ) : (
                                <p className="text-gray-500 mt-10">
                                    No travelers found matching your search.
                                </p>
                            )}
                        </div>

                        {results.length > visibleCount && (
                            <div className="text-center mt-6">
                                <button
                                    onClick={handleShowMore}
                                    className="mt-6 bg-[#1D426C] text-white px-6 py-2 rounded-lg hover:bg-[#E96421] cursor-pointer"
                                >
                                    Show More
                                </button>
                            </div>
                        )}
                    </section>
                </>
            )}
        </main>
    );
}
