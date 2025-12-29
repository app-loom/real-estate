"use client";

import Image from "next/image";

export default function ReviwePage() {
    return (
        <main>
            <div className="grid grid-cols-1 lg:grid-cols-[20%_80%] gap-16 items-start py-20">


                <div className="space-y-4">


                    <span className="inline-block  px-6 py-2 rounded-xl text-xs font-medium text-gray-900 border border-black">
                        Who we are
                    </span>

                    <div className="relative w-full h-72 rounded-3xl overflow-hidden">
                        <Image
                            src="/assets/image/house-small.jpg"
                            alt="House"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                <div className="relative">
                    <h1 className="text-4xl lg:text-6xl font-semibold leading-tight text-gray-900">
                        Discover your ideal property <br />
                        investment property. Connect <br />
                        with buyers,{" "}
                        <span className="font-bold">Restive.</span>
                    </h1>

                    <h1 className="text-4xl lg:text-6xl font-semibold leading-tight text-gray-400">
                        and smooth for smooth transactions.<br/> Find your perfect property or
                        investment.
                    </h1>

                    <button className="mt-6 bg-black text-white px-6 py-3 rounded-xl text-sm">
                        More about us
                    </button>


                    <div className="absolute top-10 right-30 w-42 h-42 rounded-2xl overflow-hidden rotate-8 shadow-xl hidden lg:block">
                        <Image
                            src="/assets/image/floating.jpg"
                            alt="Floating"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

            </div>




            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 items-end ">


                <div className="lg:col-span-2 relative rounded-3xl overflow-hidden">
                    <Image
                        src="/assets/image/modern-house.jpeg"
                        alt="Modern house"
                        width={500}
                        height={500}
                        className="object-cover w-full h-full"
                    />

                    <div className="absolute inset-0 bg-black/10" />

                    <div className="absolute bottom-6 left-6 flex gap-3">
                        {["Best of Best", "Quality Guarantee", "Good to buy"].map(
                            (item) => (
                                <span
                                    key={item}
                                    className="bg-white px-4 py-1 text-black rounded-full text-xs font-medium"
                                >
                                    {item}
                                </span>
                            )
                        )}
                    </div>

                    <button className="absolute inset-0 m-auto left-150 w-40 h-40 rounded-full bg-white/10 backdrop-blur text-white font-medium">
                        Detail
                    </button>
                </div>


                <div className="flex flex-row gap-2">
                    <div className="relative h-157 w-44 rounded-2xl overflow-hidden">
                        <Image
                            src="/assets/image/side1.webp"
                            alt="Side house"
                            fill
                            className="object-cover"
                        />
                    </div>

                    <div className="relative  h-157 w-44 rounded-2xl overflow-hidden">
                        <Image
                            src="/assets/image/side2.jpg"
                            alt="Side house"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="relative  h-157 w-44 rounded-2xl overflow-hidden">
                        <Image
                            src="/assets/image/side3.avif"
                            alt="Side house"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>


            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center py-20">
                <Stat value="300+" label="Satisfied Client’s" />
                <Stat value="620+" label="Projects Completed" />
                <Stat value="60+" label="Expert team member" />
                <Stat value="4.8%" label="Reviews Ratings" />
            </div>
            <Divider/>
        </main>
    );
}


function Stat({ value, label }) {
    return (
        <>
        <div>
            <h3 className="text-6xl font-bold  text-black">{value}</h3>
            <p className="text-black text-sm mt-1">{label}</p>
        </div>
        </>
    );
}

function Divider() {
  return <div className=" w-full mt-[-10] border-b-4 border-gray-200 my-10" />;
}

