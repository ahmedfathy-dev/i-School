import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

function Paragraph() {

  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What are coding classes?",
      answer:
        "Coding classes are lessons that teach how to create software, websites, or apps using programming languages."
    },
    {
      question: "What are coding classes for kids?",
      answer:
        "Coding classes for kids use games and simple activities to teach programming concepts in a fun way."
    },
    {
      question: "What are coding classes for kids?",
      answer:
        "Coding classes for kids use games and simple activities to teach programming concepts in a fun way."
    },
    {
      question: "What are coding classes for kids?",
      answer:
        "Coding classes for kids use games and simple activities to teach programming concepts in a fun way."
    },
    {
      question: "What are coding classes for kids?",
      answer:
        "Coding classes for kids use games and simple activities to teach programming concepts in a fun way."
    },
    {
      question: "How to explain coding to a child?",
      answer:
        "Coding can be explained as giving instructions to a computer to make it do something, just like following a recipe."
    }
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
    
      {/* Paragraph */}
      <div className="bg-blue-50 p-20">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-1xl md:text-2xl font-semibold text-gray-700 mb-6">
            Online Coding Classes for Kids
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-8">
            iSchool is the #1 online coding platform for kids offering live classes with
            world’s best coding instructors. We are the leaders of online coding courses
            for 6 to 18 years old students and have empowered a new generation of tech
            leaders since 2018. In our online coding classes for kids, we teach coding
            with innovative courses such as AI, VR, App Development, Game Development,
            Web Development on Python, HTML, CSS, Java Script, Scratch & more, that focus
            on building concepts right from a child's formative years. Our diverse
            curriculum is internationally accredited from STEM and IAIDL built by experts
            to create the best online coding classes for kids, covering essential kid's
            coding languages that enhance algorithmic thinking and fundamentals like
            logic & structure.
          </p>

        </div>
      </div>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto py-20 px-4">

        <h2 className="text-4xl font-semibold mb-8">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-xl px-6 py-5 cursor-pointer transition"
              onClick={() => toggle(index)}
            >

              <div className="flex justify-between items-center">

                <h3 className="text-gray-800 text-lg">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  size={22}
                />

              </div>

              {openIndex === index && (
                <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              )}

            </div>
          ))}
        </div>

      </section>

    </>
  );
}

export default Paragraph;