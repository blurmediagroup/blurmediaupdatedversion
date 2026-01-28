"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is UGC?",
    answer:
      "User-Generated Content (UGC) is authentic, engaging content designed for brands to post on their own social channels. More relatable than traditional ads, UGC builds trust and drives engagement through formats like street interviews, podcast clips, product reviews, testimonials, and more.",
  },
  {
    question: "What type of content styles do you offer?",
    answer:
      "We specialize in high-performing man-on-the-street interview content, known for its engaging, authentic, and viral appeal. However, we’re also open to working with other formats such as podcasts, skits, product reviews, and branded storytelling—as long as the approach aligns with creating highly engaging and organic-feeling content. Let’s discuss your vision and see what fits best!",
  },
  {
    question: "Who is your target audience?",
    answer:
      "We work with brands of all sizes, from startups to global companies, that want to connect with Gen Z and Millennial audiences through trend-driven, relatable content.",
  },
  {
    question: "How much does your service cost?",
    answer:
      "Our packages are tailored to your needs. We offer tiered pricing based on the volume of videos and additional services like paid ad licensing or custom creative briefs. Contact us for a quote that matches your goals.",
  },
  {
    question: "What's the turnaround time for content?",
    answer:
      "Depending on the scope of work, we typically deliver content within 7-10 business days after production.",
  },
  {
    question: "Can you handle everything, or do I need to be involved?",
    answer:
      "We take care of everything! From creative brainstorming to final delivery, our team handles it all. However, if you'd like to provide input, we're happy to collaborate.",
  },
  {
    question: "Do you work with paid ad campaigns?",
    answer:
      "Yes! We provide content optimized for paid ad campaigns and offer licensing options.",
  },
  {
    question: "What platforms do you create content for?",
    answer:
      "We create content for all major social media platforms, including TikTok, Instagram, YouTube, and Facebook.",
  },
  
  {
    question: "Is there a minimum commitment?",
    answer:
      "No, we do not require a minimum commitment. However, due to the nature of any organic marketing, it does take time to see results. We recommend only investing in organic if you are willing to do so for a full 3-6 months."
  },

];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container max-w-3xl mx-auto px-4"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-[10px] border-[0.5px] overflow-hidden cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <motion.div
                initial={false}
                className="bg-blue-50 p-6 flex items-start gap-4"
              >
                <span className="text-blue-500 font-semibold text-lg">
                  {index + 1}
                </span>
                <div className="space-y-4 flex-1">
                  <h3 className="text-lg font-medium text-gray-900">
                    {faq.question}
                  </h3>
                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-gray-600">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
