import React from "react";
import LiveEvents from "../../../assets/image 1.svg";
import Consultation from "../../../assets/image 2.svg";
import Community from "../../../assets/image 3.svg";

const opportunities = [
  {
    title: "Live Events",
    color: "text-sky-600",
    bulletsColor: "text-pink-500",
    buttonColor: "bg-sky-600 hover:bg-sky-500",
    buttonText: "Host an Event",
    desc: `"Engage with students in real-time through webinars, workshops, or Q&A sessions. Share your expertise, guide learners, and create an interactive learning experience that makes a real impact."`,
    bullets: [
      "Showcase your expertise and gain recognition.",
      "Connect with motivated learners and expand your network.",
      "Make a meaningful impact on students’ learning journey.",
    ],
    image: LiveEvents,
  },
  {
    title: "Offer Personalized Consultation",
    color: "text-pink-600",
    bulletsColor: "text-sky-600",
    buttonColor: "bg-pink-600 hover:bg-pink-500",
    buttonText: "Schedule Availability",
    desc: `"Provide one-on-one guidance to students, helping them with projects, career advice, or skill development. Schedule sessions at your convenience and make a direct impact on learners."`,
    bullets: [
      "Build meaningful connections with learners.",
      "Flexible scheduling, fit mentorship around your routine.",
      "Help students achieve real progress in their learning journey.",
    ],
    image: Consultation,
  },
  {
    title: "Community Support",
    color: "text-sky-600",
    bulletsColor: "text-pink-500",
    buttonColor: "bg-sky-600 hover:bg-sky-500",
    buttonText: "Get Started",
    desc: `"Contribute to our learning community by answering questions, providing feedback, and guiding groups of learners. Share your expertise asynchronously and help learners succeed together."`,
    bullets: [
      "Share knowledge at your own pace.",
      "Build a presence as a trusted mentor in the community.",
      "Influence and guide multiple learners simultaneously.",
    ],
    image: Community,
  },
];

const MentoringOpportunities: React.FC = () => (
  <section id="opportunities" className="py-12 bg-[#edf1f6] pb-16">
    <div className="text-center mb-14">
      <h2 className="text-4xl font-extrabold text-gray-900">
        Mentoring <span className="text-pink-600">Opportunities</span>
      </h2>
      <p className="text-gray-600 text-lg mt-1">
        Choose from our most popular programs and start your transformation today
      </p>
    </div>

    <div className="max-w-5xl mx-auto flex flex-col gap-20 px-6">
      {opportunities.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col lg:flex-row items-stretch justify-between gap-10 ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
        >
          {/* Text Section */}
          <div className="w-110 flex flex-col justify-between h-full space-y-4 -mt-2">
            <div>
              <h3 className={`text-[1.7rem] font-bold ${item.color} whitespace-nowrap`}>
                {item.title}
              </h3>
              <p className="text-gray-900 text-base font-medium leading-snug mt-1">{item.desc}</p>
              <ul className="mt-3 space-y-1">
                {item.bullets.map((point, i) => (
                  <li key={i} className="flex items-start text-gray-600">
                    <span className={`${item.bulletsColor} text-3xl -mt-1.5 leading-none mr-2`}>
                      •
                    </span>
                    <span className="text-[15px] leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => window.open("https://web-frontend-peach.vercel.app/", "_blank")}
              className={`${item.buttonColor} text-white px-5 py-2 rounded-lg cursor-pointer font-medium transition duration-300 w-fit mt-2`}
            >
              {item.buttonText}
            </button>
          </div>

          {/* Image Section */}
          <div
            className={`lg:w-1/2 flex justify-center items-center ${index % 2 === 0 ? "lg:-ml-14" : "lg:-mr-14"
              }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="rounded-xl object-cover w-[520px] h-[280px] transition-all duration-300"
            />
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default MentoringOpportunities;
