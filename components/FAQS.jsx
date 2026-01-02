"use client";
import { useState } from "react";
import { CONTENT } from "@/components/layout";

const FAQS = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the app compare prices across stores?",
      answer:
        "Our app uses advanced algorithms to scan and collect price data from various online retailers. It consolidates this data into an easy-to-read format, allowing users to see price variations across different stores in real-time. We ensure the information is updated frequently to reflect the latest deals and discounts.",
    },
    {
      question: "Can I get alerts for specific products?",
      answer:
        "Absolutely! You can create personalized price alerts by selecting the products you’re interested in. Simply set your desired target price, and the app will notify you through push notifications or email when the price drops to your specified amount, helping you make timely purchase decisions.",
    },
    {
      question: "Is the app free to use?",
      answer:
        "Yes, the app offers free access to core features, including basic price comparisons and tracking. For more advanced features, such as detailed analytics, exclusive deals, or priority alerts, a premium subscription plan may be available.",
    },
    {
      question: "Which stores are included in the price comparisons?",
      answer:
        "The app partners with a diverse range of trusted online and local retailers, including major e-commerce platforms, electronics stores, and specialized shops. The list of supported stores is continually updated to include new marketplaces and niche retailers.",
    },
    {
      question: "How accurate are the price alerts?",
      answer:
        "Price alerts are highly accurate, leveraging real-time data from retailers. However, there may be rare occasions when prices change between updates or due to rapid fluctuations during sales events. We recommend acting quickly once you receive a notification to take advantage of the best deals.",
    },
    {
      question: "Can I track multiple products at once?",
      answer:
        "Yes, the app supports tracking multiple products simultaneously. You can create a personalized watchlist and add as many items as you like. Each product can have its own price threshold for alerts, ensuring you stay informed about all your favorite items in one place.",
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="w-full pt-16 pb-24 md:pt-20 md:pb-28 bg-gray-50">
      <div className={CONTENT}>
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 pb-2">FAQs</h2>
          <p className="text-base text-gray-600">Answers to the most frequently asked questions.</p>
        </div>
        <div className="accordion-group space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border border-gray-200 rounded-2xl transition-colors ${
                openIndex === index
                  ? "bg-purple-SECONDARY"
                  : "bg-white hover:bg-purple-SECONDARY/30"
              }`}
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
                className="w-full px-5 md:px-6 py-5 text-left grid grid-cols-[1fr,24px] gap-4 items-center"
              >
                <span className="text-base font-medium text-gray-800">
                  {faq.question}
                </span>
                <svg
                  aria-hidden="true"
                  className={`transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M19 9L12 16L5 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              
              {openIndex === index && (
                <div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} className="px-5 md:px-6 pb-6">
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FAQS;
