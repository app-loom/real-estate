"use client";

import Image from "next/image";
import Navbar from "./Navbar";
import ReviwePage from "./Reviwe";
import CategoriesPage from "./categories";
import ResourcesSection from "./ResourcesSection";
import FAQSection from "./FAQ";
import Footer from "./Footer";

export default function HomePage() {
    return (
        <main className="bg-gray-200 min-h-screen px-4 md:px-10 lg:px-20 py-10">
            <div className="max-w-8xl mx-auto bg-white  shadow-xl p-10 space-y-14">
               < Navbar/>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                    <div className="relative rounded-3xl overflow-hidden">
                        <Image
                            src="/assets/image/home.jpg"
                            alt="Modern House"
                            width={900}
                            height={650}
                            className="object-cover w-full h-full"
                            priority
                        />

                        <div className="absolute top-4 left-4 flex gap-2">
                            {["House", "Apartment", "Residential"].map((item) => (
                                <span
                                    key={item}
                                    className="bg-white/30 backdrop-blur px-4 py-1 rounded-full text-sm font-medium text-white"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>


                    <div>
                        <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-gray-900">
                            Discover your ideal <br />
                            property Connect <br />
                            with buyers
                        </h1>

                        <div className="flex flex-wrap gap-3 mt-6">
                            {["Exclusive", "Property", "Real-estate", "Listing"].map((item) => (
                                <span
                                    key={item}
                                    className="border-2 border-gray-300 px-4 py-1 rounded-lg text-gray-500 text-sm hover:text-black hover:border-black transition cursor-pointer"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>


                        <div className="mt-10 flex gap-6 bg-[#120b0b] text-white rounded-3xl p-6 items-center">
                            <div className="flex-1">
                                <span className="text-sm opacity-70">Explore</span>
                                <h3 className="text-xl font-semibold mt-1">
                                    Discover Property Listing
                                </h3>
                                <p className="text-sm opacity-70 mt-2">
                                    Our mission is to make your real estate experience smooth.
                                </p>
                            </div>

                            <div className="relative w-96 h-62 rounded-xl overflow-hidden">
                                <Image
                                    src="/assets/image/home1.png"
                                    alt="Small house"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>


                <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">
                        Find the best place
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <input
                            className="border rounded-xl px-4 py-3 text-gray-500"
                            placeholder="Enter type"
                        />

                        <select className="border rounded-xl px-4 py-3 text-gray-500">
                            <option>Price range</option>
                        </select>

                        <select className="border rounded-xl px-4 py-3 text-gray-500">
                            <option>Property type</option>
                        </select>

                        <select className="border rounded-xl px-4 py-3 text-gray-500">
                            <option>Locations</option>
                        </select>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-4 flex-wrap">


                        <div className="flex gap-3 flex-wrap items-center">
                            <span className="text-gray-500 text-sm">Filter:</span>

                            {["House", "Apartment", "Residential"].map((item) => (
                                <span
                                    key={item}
                                    className="border px-4 py-1 rounded-full text-gray-400 text-sm cursor-pointer hover:bg-black hover:text-white transition"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>


                        <button className="bg-[#120b0b] text-white rounded-xl px-34 py-3 whitespace-nowrap">
                            Search Apartment
                        </button>

                    </div>

                </div>
<ReviwePage />
<CategoriesPage /> 
<ResourcesSection />
<FAQSection />
            </div>
            <Footer />
        </main>
    );
}
