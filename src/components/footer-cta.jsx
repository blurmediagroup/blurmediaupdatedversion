"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";

export default function FooterCTA() {
  return (
    <section className="py-12 relative overflow-hidden bg-gradient-to-r from-blue-50 to-blue-100/80 ">
      <div className="container px-4 mx-auto">
        <div className="relative   px-8 py-10 flex flex-col md:flex-row items-center justify-center">
          {/* Background blur effect */}

          {/* Content */}
          <div className="flex items-centers justify-between md:flex-row flex-col lg:flex-row w-full max-w-[1000px]">
            <div className="flex flex-col items-center justify-center md:items-left">

            <motion.h2
              className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 w-full max-w-[500px] text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              We Take the Blur Out of Content Creation.
            </motion.h2>
            <motion.p
              className="text-sm text-center md:text-left md:text-md  text-gray-900 mb-2 w-full max-w-[500px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Trusted by the brands shaping tomorrow
            </motion.p>
              </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center items-center w-full md:max-w-[200px]"
            >
              <Button
                asChild
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full md:w-auto w-full"
              >
                <Link href="/work-with-us">Work with us</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
