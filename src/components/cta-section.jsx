"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"

export function CTASection() {
  return (
    <section className="relative py-16 overflow-hidden w-full bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="absolute inset-0 bg-black/20" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">
          Blur the Ordinary. Focus on the Extraordinary.
        </h2>
        <p className="text-lg text-white/90 mb-6">Trusted by brands shaping the future.</p>
        <Button asChild size="lg" variant="default" className="bg-white text-[#2973B2] hover:bg-white/90">
          <Link href="/work-with-us">Work With Us</Link>
        </Button>
      </motion.div>
    </section>
  )
}

