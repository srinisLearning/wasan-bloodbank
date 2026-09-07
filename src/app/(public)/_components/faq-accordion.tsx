"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Who can donate blood?",
    answer:
      "Most healthy adults aged 18-65, weighing at least 50 kg (110 lbs), can donate blood. You must be in good general health and feel well on the day of donation.",
  },
  {
    question: "How long does a blood donation take?",
    answer:
      "The actual blood drawing process takes only about 8-10 minutes. However, the entire process, including registration, health history check, and post-donation rest, takes about 45 minutes to an hour.",
  },
  {
    question: "Is it safe to donate blood?",
    answer:
      "Yes, donating blood is completely safe. Sterile, single-use equipment is used for each donor, making it impossible to catch a disease from donating blood.",
  },
  {
    question: "How often can I donate?",
    answer:
      "You can safely donate whole blood every 56 days (8 weeks). This allows your body enough time to fully replenish its red blood cell supply.",
  },
  {
    question: "What should I do before donating?",
    answer:
      "Eat a healthy, iron-rich meal, drink plenty of water (an extra 16 oz), and get a good night's sleep before your donation. Avoid alcohol and caffeine just prior to donating.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-4">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm transition-all duration-300"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 flex justify-between items-center text-left focus:outline-none hover:bg-gray-50 transition-colors"
            >
              <span className="font-semibold text-gray-800 text-base">{faq.question}</span>
              <span className="text-primary ml-4 shrink-0">
                {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </button>
            <div
              className={cn(
                "px-6 overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "max-h-40 pb-4 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
