import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-slate-200 dark:border-slate-800 last:border-0 py-4 transition-colors duration-300">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-2 text-left focus:outline-none group"
      >
        <span className="text-base font-bold text-slate-800 dark:text-slate-200 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors duration-200">
          {question}
        </span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-amber-600 dark:text-amber-500 flex-shrink-0 ml-4" />
        ) : (
          <ChevronDown className="h-5 w-5 text-slate-400 group-hover:text-slate-650 dark:text-slate-500 dark:group-hover:text-slate-350 flex-shrink-0 ml-4" />
        )}
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-60 mt-2 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question: "How do I start the buying process with LuxeEstate?",
      answer: "Starting is simple! You can browse our listings, filter by your preferences, and once you find a property you love, submit an inquiry form on its details page. One of our dedicated luxury consultants will contact you within 24 hours to schedule a viewing and guide you through the process."
    },
    {
      question: "Are there any hidden service fees when renting or buying?",
      answer: "No, we believe in complete transparency. All brokerage fees, closing costs, and standard agent commission splits are detailed upfront before you sign any paperwork. We work closely with escrow companies to ensure full disclosure of municipal transfer fees and assessments."
    },
    {
      question: "Can LuxeEstate assist with obtaining a mortgage or financing?",
      answer: "Absolutely. We partner with premier private banks and mortgage lenders to offer competitive rates and pre-approval services. Our agents can introduce you to financing specialists experienced in handling conforming loans, jumbo mortgages, and foreign national loans."
    },
    {
      question: "What is your property valuation process?",
      answer: "We utilize comprehensive comparative market analysis (CMA) combined with real-time sales data and proprietary valuation algorithms. We evaluate neighborhood trends, historical appreciation rates, building specifications, and current inventory to determine an accurate, competitive market valuation for your listing."
    },
    {
      question: "Can I list my commercial property on your site?",
      answer: "Yes, we handle residential, commercial (offices, retail, industrial), and land plot listings. You can get in touch with our commercial division via our Contact page, and a specialist will arrange a consultation to list and market your commercial assets."
    }
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <div className="inline-flex h-9 items-center justify-center rounded-full bg-amber-50 dark:bg-amber-950/20 px-4 text-xs font-bold text-amber-700 dark:text-amber-500 tracking-widest uppercase mb-4">
          <HelpCircle className="mr-1.5 h-4 w-4" /> Help Center
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 text-sm text-slate-550 dark:text-slate-400">
          Find quick answers to common questions about buying, renting, and listing properties.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/50 dark:bg-slate-900/60 backdrop-blur-xs">
        {faqs.map((faq, idx) => (
          <FAQItem
            key={idx}
            question={faq.question}
            answer={faq.answer}
            isOpen={activeIndex === idx}
            onToggle={() => setActiveIndex(activeIndex === idx ? -1 : idx)}
          />
        ))}
      </div>
    </div>
  );
}
