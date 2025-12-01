import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
    {
    question: "Do I need coding experience to join?",
    answer:
      "No, Our programs are beginner-friendly and start from the basics.",
  },
  {
    question: "How long are the bootcamps?",
    answer:
      "Bootcamps typically run for 8-16 weeks, depending on your chosen track.",
  },
  {
    question: "Will i get job placement support?",
    answer:
      "Yes! We provide career guidence, resume reviews, and interview prep.",
  },
  {
    question: "What’s included in the program fee?",
    answer:
      "Access to mentors, live sessions, projects, and career support resources.",
  },
  {
    question: "Can I switch bootcamps if i change my mind?",
    answer:
      "Yes, You can switch within the first week after discussing with our team.",
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 pb-16 bg-[#f5f7f9]">
      <div className="max-w-5xl mx-auto px-6 text-center">
        
        {/* Title */}
        <h2 className="text-4xl font-extrabold text-gray-900">
          Frequently Asked <span className="text-sky-600">Questions</span>
        </h2>
        <p className="text-gray-500 text-lg mt-1">
          Everything you need to know about Next Coach
        </p>

        {/* FAQ List */}
        <div className="mt-10 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="border-2 border-sky-50 rounded-xl p-5 shadow-sm cursor-pointer transition-all"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>

                  {/* Arrow */}
                  <FiChevronDown
                    className={`text-gray-600 text-2xl transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </div>

                {/* Answer */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? "max-h-40 mt-1" : "max-h-0"
                  }`}
                >
                  <p className="text-gray-500 text-left">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
