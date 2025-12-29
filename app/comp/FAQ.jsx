"use client";

import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "How do i know if a property is a good investment?",
    answer:
      "Experience urban sophistication in this modern apartment featuring open-plan living, floor sophistication in this modern apartment featuring.",
  },
  {
    id: 2,
    question: "What type of properties do you sell?",
    answer:
      "Experience urban sophistication in this modern apartment featuring open-plan living, floor sophistication in this modern apartment featuring.",
  },
  {
    id: 3,
    question: "Do i need to hire a real estate agent?",
    answer:
      "Experience urban sophistication in this modern apartment featuring open-plan living, floor sophistication in this modern apartment featuring.",
  },
  {
    id: 4,
    question: "What's the process for buying a property?",
    answer:
      "Experience urban sophistication in this modern apartment featuring open-plan living, floor sophistication in this modern apartment featuring.",
  },
  {
    id: 5,
    question: "Can i tour a property before purchasing?",
    answer:
      "Experience urban sophistication in this modern apartment featuring open-plan living, floor sophistication in this modern apartment featuring.",
  },
];

export default function FAQSection() {
  const [active, setActive] = useState(2);

  return (
    <section className="mt-30">
      <div className="max-w-8xl mx-auto px-6">
  <div className="flex flex-col md:flex-row justify-between gap-6 mb-14">
          <h2 className="text-4xl md:text-6xl leading-tight text-gray-900">
           Frequently asked <br /> questions
          </h2>

          <p className="max-w-2xl text-gray-500 text-xl  leading-relaxed">
            Experience urban sophistication in this modern apartment featuring
            open-plan living, floor sophistication in this modern apartment
            featuring.
          </p>
        </div>
      
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = active === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-xl transition-all duration-300 ${
                  isOpen
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-900"
                }`}
              >
              
                <button
                  onClick={() => setActive(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between px-6 py-5"
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`text-sm ${
                        isOpen ? "text-gray-400" : "text-gray-400"
                      }`}
                    >
                      0{faq.id}.
                    </span>
                    <span className="font-medium">
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className={`w-7 h-7 flex items-center justify-center rounded-full border ${
                      isOpen
                        ? "border-gray-600 text-white"
                        : "border-gray-300 text-gray-700"
                    }`}
                  >
                    {isOpen ? "×" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-gray-300 max-w-3xl">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
