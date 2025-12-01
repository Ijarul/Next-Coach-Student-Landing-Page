import React from "react";
import { Award,Users,CodeXml,BookOpen    } from "lucide-react";

const cards = [
  {
    icon: <BookOpen size={28} className="text-pink-500" />,
    title: "Flexible Teaching",
    desc: "Master cutting-edge technologies with comprehensive, industry-relevant curriculum designed by experts.",
  },
  {
    icon: <CodeXml  size={28} className="text-pink-500" />,
    title: "Hands-On Projects",
    desc: "Apply your knowledge through real-world projects that huild your portfolio and showcase your expertise.",
  },
  {
    icon: <Award size={28} className="text-pink-500" />,
    title: "Internships",
    desc: "Get matched with top companies for internships and gain valuable professional experience.",
  },
  {
    icon: <Users size={28} className="text-pink-500" />,
    title: "Expert mentorship",
    desc: "Learn from industry professionals who guide you every step of your tech career journey.",
  },
];

const WhyMentorSection: React.FC = () => (
  <section id="why-us" className="py-12 pb-16 bg-[#fbfafa]">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-extrabold text-gray-900">
        Why Choose <span className="text-pink-500">Next Coach</span>?
      </h2>
      <p className="text-gray-600 text-lg mt-3">
        We provide everything you need to succeed in your tech career journey
      </p>
    </div>

    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 mb-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white  pt-6 pb-4 px-6 shadow-sm border-2 border-pink-100 rounded-2xl
                     hover:shadow-lg hover:border-pink-400 hover:border-2 transform hover:scale-[1.05] 
                     transition duration-300 ease-in-out"
        >
          <div className="bg-pink-100 p-3 rounded-lg inline-flex mb-4">
            {card.icon}
          </div>
          <h3 className="text-lg font-bold text-gray-700">
            {card.title}
          </h3>
          <p className="text-gray-500 text-base font-semibold leading-relaxed">{card.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default WhyMentorSection;
