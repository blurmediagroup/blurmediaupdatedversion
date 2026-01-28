"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Instagram, Facebook, Youtube } from "lucide-react"
import { FaTiktok } from "react-icons/fa"
import Image from "next/image"

const steps = [
  {
    title: "Consultation",
    description:
      "We dive deep into your brand's identity, goals, and audience, ensuring we fully understand your vision and what you aim to achieve.",
    badge: "01",
    image: "/consultation.png",
  },
  {
    title: "Content Planning",
    description:
      "We handle the research and develop creative concepts tailored to your brand and goals, providing a clear direction for impactful content.",
    badge: "02",
    image: "/content-planning.png",
  },
  {
    title: "Production",
    description:
      "We bring your ideas to life with expert filming and editing, ensuring every shot is refined and every detail polished to perfection.",
    badge: "03",
    image: "/production.png",
  },
  {
    title: "Delivery",
    description:
      "Receive finalized, ready-to-use content tailored to your goals—whether for organic engagement or high-impact paid campaigns across your brand's social channels.",
    badge: "04",
    image: "/dilevery.png",
  },
]

const socialPlatforms = [
  { icon: Instagram, name: "Instagram" },
  { icon: Facebook, name: "Facebook" },
  { icon: FaTiktok, name: "TikTok" },
  { icon: Youtube, name: "YouTube" },
]

export default function ProcessSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const lineHeight = useTransform(scrollYProgress, [0, 0.9], ["-20%", "100%"])

  const circleScales = Array(steps.length)
    .fill(null)
    .map((_, index) => {
      return useTransform(scrollYProgress, [index / steps.length, (index + 1) / steps.length], [0, 1])
    })

  return (
    <section ref={containerRef} className="py-24 overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Process</h2>
            <p className="text-gray-600 text-lg">
              We follow a proven process to deliver exceptional results for every project.
            </p>
          </motion.div>

          <motion.div
            className="flex justify-center gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {socialPlatforms.map((platform, index) => (
              <div
                key={index}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <platform.icon className="w-6 h-6 text-gray-700" />
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative">
          {/* Timeline Line with Circles */}
          <div className="hidden md:block absolute left-1/2 top-0 w-[5px] h-full -translate-x-1/2">
            {/* Background line */}
            <div className="absolute inset-0 bg-gray-200" />

            {/* Animated blue line */}
            <motion.div
              className="absolute top-0 left-0 w-full bg-[#2973B2] origin-top"
              style={{ height: lineHeight }}
            />

            {/* Circles */}
            {steps.map((_, index) => (
              <div
                key={index}
                className="absolute w-6 h-6 -translate-x-1/2 left-1/2 bg-white rounded-full border-3 border-gray-200"
                style={{ top: `${(index / (steps.length - 1)) * 100}%` }}
              >
                {/* Animated blue circle overlay */}
                <motion.div
                  className="absolute inset-0 bg-[#2973B2] rounded-full"
                  style={{
                    scale: circleScales[index],
                  }}
                />
              </div>
            ))}
          </div>

          <div className="md:space-y-0 space-y-5">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col gap-x-[80px] ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center justify-between px-[50px]`}
              >
                <motion.div
                  className="flex-1 space-y-6 max-w-[500px]"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="inline-flex items-center justify-center px-7 py-2 rounded-full text-blue-400 bg-gray-100 text-xl font-medium">
                    {step.badge}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tight">{step.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{step.description}</p>
                </motion.div>
                <motion.div
                  className="flex-1 max-w-[500px]"
                  initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div
                    className={`relative group transition-all duration-500 ease-in-out 
                      hover:rotate-2 hover:-translate-y-2
                      ${index % 2 === 0 ? "rotate-3" : "-rotate-3"}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br hover:cursor-pointer from-blue-400 to-blue-500 opacity-75 rounded-3xl group-hover:blur-xl transition-all duration-500 -z-10" />
                    {/* <div className="relative aspect-[4/3] w-full flex items-center justify-center bg-gradient-to-br from-white to-gray-100 rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-500 overflow-hidden">
                      <div className="absolute inset-2 bg-white rounded-2xl" />
                      <div className="absolute inset-0 bg-opacity-50 bg-gradient-to-br from-blue-200 to-blue-200" />
                      <div className="absolute w-32 h-32 bg-[#2973B2] rounded-full blur-3xl opacity-20 -top-16 -left-16 group-hover:opacity-30 transition-opacity duration-500" />
                      <div className="absolute w-32 h-32 bg-[#2973B2] rounded-full blur-3xl opacity-20 -bottom-16 -right-16 group-hover:opacity-30 transition-opacity duration-500" />
                      <Image
                        src={step.image || "/placeholder.svg"}
                        alt={step.title}
                        width={400}
                        height={300}
                        className="relative z-10 rounded-2xl object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 hover:cursor-pointer"
                      />
                    </div> */}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

