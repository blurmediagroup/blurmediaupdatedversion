'use client'

import { motion } from 'framer-motion'
import { Target, Users, Video, TrendingUp } from 'lucide-react'

import { Button } from './ui/button'
import { ArrowRight } from 'lucide-react'

import Link from 'next/link'

const features = [
  {
    icon: Target,
    title: "Tailored Strategies for Success",
    description: "Custom solutions for organic growth and paid performance, crafted by experts in the man-on-the-street content niche."
  },
  {
    icon: Users,
    title: "Proven Success & Credibility",
    description: "With millions of followers grown and billions of views gained, we know what works. Our expertise in viral content, trends, and audience engagement ensures your brand gets the attention it deserves."
  },
  {
    icon: Video,
    title: "Premium Quality Content",
    description: "High-quality video production designed to captivate audiences and build trust with your brand."
  },
  {
    icon: TrendingUp,
    title: "Effortless Scaling",
    description: "Achieve measurable growth and scale your campaigns without the heavy lifting—we handle it all for you."
  }
]

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Why Choose Us?
        </h2>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative p-6 rounded-xl bg-gradient-to-br from-blue-50 to-white shadow-lg"
            >
              <div className="absolute top-6 left-6 p-2 bg-blue-100 rounded-lg">
                <feature.icon className="w-6 h-6 text-[#2973B2]" />
              </div>
              <div className="ml-16">
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className='flex justify-center items-center w-full my-6'>

        <motion.div
              className="flex flex-wrap gap-4 justify-center md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <Button
                asChild
                size="lg"
                variant="default"
                className="bg-black hover:bg-gray-800 text-white rounded-full group md:h-14 md:text-[18px]"
              >
                <Link href="/about-us" className="flex items-center gap-2">
                  More about us
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
              </div>
      </div>
    </section>
  )
}

