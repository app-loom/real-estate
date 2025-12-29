"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useState } from "react";

import {
    FaHome,
    FaBuilding,
    FaCubes,
    FaCrown,
    FaCity,
    FaWater,
} from "react-icons/fa";

const categories = [
    { label: "Single-Family Homes", icon: FaHome },
    { label: "Tiny duplex house", icon: FaBuilding },
    { label: "Modular prefab homes", icon: FaCubes },
    { label: "Luxurious estates", icon: FaCrown },
    { label: "Mid-Range Homes", icon: FaCity },
    { label: "Ultra-Luxury Estates", icon: FaCrown },
    { label: "Waterfront Homes", icon: FaWater },
    { label: "Condominiums condos", icon: FaBuilding },
];

const tabs = ["Home", "Living Room", "Kitchen", "Swimming Pool", "Bedroom"];
const projects = Array(6).fill({
    name: "Spiraling Jungle",
    price: "$420m - $620m",
    image: "/assets/projects/house.jpg",
});


const testimonials = [
    {
        id: 1,
        name: "Randy Baptista",
        role: "CEO at this company",
        image: "/avatar1.jpg",
        text: "I was very impressed with the service I received from Plumco. The plumber was on time, professional, and did an excellent job. I would highly recommend them to anyone looking for a reliable plumber.",
    },
    {
        id: 2,
        name: "Sarah Johnson",
        role: "Marketing Head",
        image: "/avatar2.jpg",
        text: "Excellent experience from start to finish. The team was responsive, professional, and delivered exactly what was promised.",
    },
    {
        id: 3,
        name: "Michael Lee",
        role: "Product Manager",
        image: "/avatar3.jpg",
        text: "Top-notch service and very reliable. I truly appreciate their attention to detail and customer support.",
    },
];


export default function categoriesPage() {
    const [index, setIndex] = useState(0);
    const current = testimonials[index];

    const prev = () =>
        setIndex((index - 1 + testimonials.length) % testimonials.length);
    const next = () =>
        setIndex((index + 1) % testimonials.length);
    return (
        <main>
            <div className="max-w-8xl mx-auto space-y-16">

                <section className="mt-40">
                    <h2 className="text-4xl md:text-6xl font-semibold text-gray-900 text-center mb-20">
                        Our Top Categories
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-8xl mx-auto">
                        {categories.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.label}
                                    className="group rounded-2xl px-12 py-12 flex flex-col items-center justify-center text-center gap-2 bg-gray-100 cursor-pointer transition-all duration-300 hover:bg-black">
                                    <Icon
                                        className="text-2xl text-gray-700 transition-colors duration-300 group-hover:text-white" />
                                    <span className="text-xl font-semibold leading-tight text-gray-800 transition-colors duration-30 group-hover:text-white ">
                                        {item.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </section>
                <section>
                    <div className="flex items-start justify-between py-20">


                        <div className="flex flex-col gap-3">
                            <span className="inline-block font-semibold text-sm text-gray-900 ">
                                04 WHAT WE OFFERS
                            </span>

                            <h2 className="text-6xl font-semibold text-gray-900">
                                Recent Our project
                            </h2>
                        </div>


                        <div className="bg-gray-100 rounded-xl p-2 flex text-sm h-fit">
                            <button className="px-6 py-2 rounded-lg bg-white shadow text-gray-900">
                                Buying
                            </button>
                            <button className="px-6 py-2 text-gray-500">
                                Selling
                            </button>
                        </div>

                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, i) => (
                            <div
                                key={i}
                                className="relative rounded-3xl overflow-hidden bg-black"
                            >
                                <Image
                                    src={project.image}
                                    alt="Project"
                                    width={500}
                                    height={400}
                                    className="object-cover w-full h-full"
                                />


                                <span className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-medium text-black">
                                    Good to buy
                                </span>


                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
                                    <p className="text-xs opacity-80">Project Name</p>
                                    <h3 className="text-lg font-semibold">
                                        {project.name}
                                    </h3>

                                    <div className="flex justify-between items-center mt-2">
                                        <p className="text-sm">{project.price}</p>
                                        <button className="bg-white text-black px-3 py-1 rounded-full text-xs font-medium">
                                            Good to buy
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                <section>


                    <h2 className="text-4xl md:text-6xl font-semibold text-gray-900 text-center py-12">
                        See more clearly with <br />
                        the <span className="text-gray-400">360°</span>camera
                    </h2>


                    <div className="flex justify-center gap-2 flex-wrap ">
                        <div className="bg-gray-200 py-2 px-6 rounded-xl">
                            {tabs.map((tab) => (

                                <button
                                    key={tab}
                                    className="px-5 py-2 rounded-xl text-sm bg-gray-200 text-gray-600 transition-all duration-300 hover:bg-white hover:text-gray-900 hover:shadow">
                                    {tab}
                                </button>

                            ))}
                        </div>
                    </div>


                    <div className="relative rounded-3xl overflow-hidden max-w-6xl mx-auto">

                        <Image
                            src="/assets/image/living-room.jpg"
                            alt="360 Living Room"
                            width={1400}
                            height={800}
                            className="object-cover w-full h-full"
                            priority
                        />

                        <div className="absolute right-10 top-1/2 -translate-y-1/2">
                            <button className="w-32 h-32 rounded-full bg-white/70 backdrop-blur flex flex-col items-center justify-center text-sm text-gray-800 shadow-lg hover:scale-105 transition">
                                <span className="text-lg">↗</span>
                                View All
                            </button>
                        </div>

                    </div>
                </section>
                <div className="max-w-8xl mx-auto px-6 text-center relative">


                    <h2 className="text-4xl md:text-6xl text-gray-900  mb-14 ">
                        Our Customer Saying
                    </h2>


                    <div className="flex justify-center gap-4 mb-10">
                        {testimonials.map((item, i) => (
                            <div
                                key={item.id}
                                className={`rounded-full p-1 transition ${i === index ? "scale-110" : "opacity-60"
                                    }`}
                            >
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={64}
                                    height={64}
                                    className="rounded-full object-cover"
                                />
                            </div>
                        ))}
                    </div>


                    <p className="max-w-3xl mx-auto  text-gray-500 text-2xl leading-relaxed mb-8">
                        {current.text}
                    </p>

                    <h4 className="font-semibold text-lg text-gray-900">
                        {current.name}
                    </h4>
                    <p className="text-sm text-gray-500">
                        {current.role}
                    </p>

                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 border rounded-full p-3 text-gray-600 hover:text-gray-900  transition"
                    >
                        <ChevronLeft size={34} />
                    </button>

                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 border rounded-full p-3 text-gray-600 hover:text-gray-900  transition"
                    >
                        <ChevronRight size={34} />
                    </button>
                </div>
            </div>
        </main>
    );
}
