"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Users, ShoppingBag, Play, Sparkles } from "lucide-react";

const words = ["Growth", "Conversion", "Engagement", "Results"];

// Floating card components
const CreatorCard = () => (
  <motion.div
    className="absolute left-15 top-12 bg-white rounded-xl p-3 shadow-lg flex items-center gap-2 w-48"
    initial={{ opacity: 0, x: 20 }}
    animate={{
      opacity: 1,
      x: 0,
      y: [0, -10, 0],
    }}
    transition={{
      y: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
      opacity: { duration: 0.5 },
      x: { duration: 0.5 },
    }}
  >
    <div className="bg-blue-100 p-2 rounded-lg">
      <Users className="w-4 h-4 text-blue-600" />
    </div>
    <div className="flex-1">
      <p className="text-sm font-semibold">50% Lower CPA</p>
      <p className="text-xs text-gray-500">
        UGC Cuts Customer Acquisition Costs in Half
      </p>
    </div>
  </motion.div>
);

const ConversionCard = () => (
  <motion.div
    className="absolute -right-0 top-32 bg-white rounded-xl p-3 shadow-lg flex items-center gap-2 w-44"
    initial={{ opacity: 0, x: -20 }}
    animate={{
      opacity: 1,
      x: 0,
      y: [0, 10, 0],
    }}
    transition={{
      y: {
        duration: 2.5,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
        delay: 0.5,
      },
      opacity: { duration: 0.5 },
      x: { duration: 0.5 },
    }}
  >
    <div className="bg-green-100 p-2 rounded-lg">
      <ShoppingBag className="w-4 h-4 text-green-600" />
    </div>
    <div className="flex-1">
      <p className="text-sm font-semibold">4x Engagement</p>
      <p className="text-xs text-gray-500">
        UGC Outperforms Traditional Brand Content
      </p>
    </div>
  </motion.div>
);

const EngagementCard = () => (
  <motion.div
    className="absolute left-15 bottom-32 bg-white rounded-xl p-3 shadow-lg flex items-center gap-2 w-40"
    initial={{ opacity: 0, x: 20 }}
    animate={{
      opacity: 1,
      x: 0,
      y: [0, -8, 0],
    }}
    transition={{
      y: {
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
        delay: 1,
      },
      opacity: { duration: 0.5 },
      x: { duration: 0.5 },
    }}
  >
    <div className="bg-purple-100 p-2 rounded-lg">
      <Play className="w-4 h-4 text-purple-600" />
    </div>
    <div className="flex-1">
      <p className="text-sm font-semibold">79% Trust</p>
      <p className="text-xs text-gray-500">
        Consumers Prefer UGC Over Brand Ads
      </p>
    </div>
  </motion.div>
);

const TrendingCard = () => (
  <motion.div
    className="absolute -right-0 bottom-16 bg-white rounded-xl p-3 shadow-lg flex items-center gap-2 w-44"
    initial={{ opacity: 0, x: -20 }}
    animate={{
      opacity: 1,
      x: 0,
      y: [0, 8, 0],
    }}
    transition={{
      y: {
        duration: 2.8,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
        delay: 1.5,
      },
      opacity: { duration: 0.5 },
      x: { duration: 0.5 },
    }}
  >
    <div className="bg-orange-100 p-2 rounded-lg">
      <Sparkles className="w-4 h-4 text-orange-600" />
    </div>
    <div className="flex-1">
      <p className="text-sm font-semibold">400% Higher CTR</p>
      <p className="text-xs text-gray-500">UGC Boosts Paid Ad Performance</p>
    </div>
  </motion.div>
);

export function HeroSection() {
  const [currentWord, setCurrentWord] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(console.error);
    }
  }, []);

  return (
    <div className="relative h-full min-h-[85vh] flex items-center overflow-hidden py-[20px] mt-[50px]">
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-400/20 via-blue-100/30 to-transparent z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center ">
          <motion.div
            className="space-y-6 z-0"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center md:justify-start"
            >
            

              <div className="inline-flex items-center px-4 py-1.5 md:bg-blue-100 bg-blue-200 rounded-full text-sm font-medium text-[#2973B2]">
              UGC That Blurs the Competition
            </div>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight md:text-left text-center">
              From Strategy to Production: UGC Designed for <br />
              <span className="text-[#2973B2]] inline-block overflow-hidden h-[1.2em] align-baseline">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[currentWord]}
                    className="inline-block text-[#2973B2]"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {words[currentWord]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <motion.p
              className="text-lg text-gray-600 max-w-2xl md:text-left text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Your partner in creating UGC that captivates, connects, and
              converts. From concept to execution, we craft authentic street
              interview content for brands to post across their social channels,
              driving sustainable growth and real results across organic and
              paid campaigns.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 justify-center md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button
                asChild
                size="lg"
                variant="default"
                className="bg-black hover:bg-gray-800 text-white rounded-full group"
              >
                <Link href="/work-with-us" className="flex items-center gap-2">
                  Work with us
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
          <motion.div className="absolute inset-0 bg-gradient-to-br h-3xl w-[60%] left-[25%] from-blue-300/40 to-indigo-300/40 rounded-full blur-2xl -z-40" />
          <div className="relative">
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="w-[280px] h-[560px] bg-gradient-to-b from-gray-900 to-gray-800 rounded-[3rem] border-[6px] border-gray-700 overflow-hidden mx-auto shadow-2xl">
                <div className="w-full h-full relative">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/placeholder.svg"
                  >
                    <source src="https://drive.google.com/uc?export=download&id=1U91dbA8gGx5feEB9etVeq-7PNIKjJzt8" type="video/mp4" />
                  </video>

                  {/* Phone UI Elements */}
                </div>
              </div>

              {/* Floating Cards */}
              <CreatorCard />
              <ConversionCard />
              <EngagementCard />
              <TrendingCard />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
