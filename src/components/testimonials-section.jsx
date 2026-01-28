'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    quote: "Blur Media Group delivered beyond our expectations. Their authentic UGC production transformed our campaign results!",
    author: "Client A"
  },
  {
    quote: "Their content that converts truly helped us connect with Gen Z and Millennials like never before.",
    author: "Client B"
  },
  {
    quote: "A seamless process from start to finish. We achieved measurable growth and couldn't be happier!",
    author: "Client C"
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          What Our Clients Are Saying
        </h2>
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-white/50 backdrop-blur-sm">
                <CardContent className="p-8 md:p-12">
                  <Quote className="w-12 h-12 text-[#2973B2] mb-6" />
                  <p className="text-xl md:text-2xl text-gray-700 mb-6">
                    {testimonials[currentIndex].quote}
                  </p>
                  <p className="text-lg font-medium text-blue-600">
                    {testimonials[currentIndex].author}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex justify-center mt-8 gap-4">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="p-2 rounded-full bg-white shadow-md hover:bg-gray-50"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

