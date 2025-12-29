"use client";

import Image from "next/image";
import { Calendar } from "lucide-react";

const resources = [
  {
    title: "DIY Projects That Help Your Home Sell Faster.",
    image: "/res1.jpg",
    date: "April 14, 2025",
  },
  {
    title: "How to Start Earning Passive Income with Rental Properties.",
    image: "/res2.jpg",
    date: "April 14, 2025",
  },
  {
    title: "Airbnb vs. Long-Term Rental: What’s More Profitable in 2025?",
    image: "/res3.jpg",
    date: "April 14, 2025",
  },
  {
    title: "10 Common Mistakes to Avoid When Buying a Home",
    image: "/res4.jpg",
    date: "April 14, 2025",
  },
];

function Card({ item }) {
  return (
    <div className="space-y-4">
      <div className="relative h-[280px] w-full rounded-2xl overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      <h3 className="text-2zl  text-gray-900 font-semibold leading-snug ">
        {item.title}
      </h3>

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-gray-900">
          <Calendar size={14} />
          {item.date}
        </span>

        <button className="border-2 border-gray-300 rounded-lg text-gray-900 px-4 py-1.5 text-xs hover:bg-gray-100 transition">
          Read More articles
        </button>
      </div>
    </div>
  );
}

export default function ResourcesSection() {
  return (
    <section className="mt-40">
      <div className="max-w-8xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between gap-6 mb-14">
          <h2 className="text-4xl md:text-6xl leading-tight text-gray-900">
            Read our latest <br /> Resources
          </h2>

          <p className="max-w-2xl text-gray-500 text-xl  leading-relaxed">
            Experience urban sophistication in this modern apartment
            featuring open-plan living, floor sophistication in this
            modern apartment featuring
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 mb-12">
          <Card item={resources[0]} />
          <Card item={resources[1]} />
        </div>


        <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-10">
          <Card item={resources[2]} />
          <Card item={resources[3]} />
        </div>

        <div className="relative h-[620px] rounded-3xl overflow-hidden mt-30">


                    <Image
                        src="/hero-property.jpg"
                        alt="Modern property"
                        fill
                        className="object-cover"
                        priority
                    />


                    <div className="absolute inset-0 bg-black/40" />

                    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">

                        <h1 className="text-white text-4xl md:text-6xl lg:text-7xl leading-tight mb-4">
                            Read to make your <br className="hidden md:block" />
                            property a reality?
                        </h1>

                        <p className="text-white/80 max-w-xl text-sm md:text-base mb-8">
                            Experience urban sophistication in this modern apartment
                            featuring open-plan living, floor sophistication.
                        </p>


                        <div className="flex gap-4">
                            <button className="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-black/80 transition">
                                Get Started Now
                            </button>

                            <button className="bg-white text-black px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                                Book a call
                            </button>
                        </div>

                    </div>
                </div>
      </div>
    </section>
  );
}
