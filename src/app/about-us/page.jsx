"use client";

import { motion } from "framer-motion";
import { Rocket, TrendingUp, LineChart, Trophy, Instagram } from "lucide-react";
import Image from "next/image";
// import { CTASection } from "@/components/cta-section";
// import FooterCTA from "@/components/footer-cta";
import Footer from "@/components/footer";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="relative min-h-screen pt-[50px] bg-gradient-to-b from-white to-blue-50 ">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
        {/* Removed pink circle */}
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center px-4 py-1.5 bg-blue-100 rounded-full text-sm font-medium text-[#2973B2]">
              About Us
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-[#2973B2] to-purple-600 text-transparent bg-clip-text">
              What Sets Us Apart
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="relative pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose prose-lg max-w-none mb-16"
          >
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              Most UGC agencies settle for generic content—we don't. At Blur
              Media Group, we craft engaging, algorithm-ready UGC that hooks
              audiences and delivers results, with a proven track record of over
              <span className="text-[#2973B2] font-semibold">
                {" "}
                3 billion views{" "}
              </span>
              accumulated and
              <span className="text-[#2973B2] font-semibold">
                {" "}
                20+ million followers{" "}
              </span>
              gained.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 my-[70px]">
            {[
              {
                icon: Rocket,
                title: "360° UGC Agency",
                description: "We handle everything from planning to delivery.",
                gradient: "from-blue-500 to-blue-600",
              },
              {
                icon: TrendingUp,
                title: "Trendsetters",
                description:
                  "We create trends, delivering unique, viral-ready content.",
                gradient: "from-blue-500 to-blue-600",
              },
              {
                icon: LineChart,
                title: "Organic Growth",
                description: "Our videos drive engagement across all channels.",
                gradient: "from-blue-500 to-blue-600",
              },
              {
                icon: Trophy,
                title: "Proven Track Record",
                description:
                  "3 billion views generated, 20+ million followers grown.",
                gradient: "from-blue-500 to-blue-600",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative h-full p-8 rounded-3xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div
                    className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-4`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-[#2973B2] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Founders Section */}
          <div className="space-y-20">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row items-center gap-12 md:gap-24"
            >
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center px-4 py-1.5 bg-blue-100 rounded-full text-sm font-medium text-[#2973B2]">
                  Co-Founder
                </div>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black bg-clip-text">
                  Meet Eric Suerez
                </h2>
                <div className="flex flex-col gap-y-4 relative">
                  <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-300 to-[#0469a0] rounded-full" />
                  <p className="text-md text-gray-600 leading-relaxed pl-4">
                    Eric is a content creator and entrepreneur with 6 years of
                    experience, more than 2 billion views, and a following of 5
                    million+ across platforms. Known for his viral
                    man-on-the-street content, Eric engages audiences with
                    relatable, attention-grabbing videos that drive high
                    engagement.
                  </p>
                  <p className="text-md text-gray-600 leading-relaxed pl-4">
                    He graduated from Arizona State University's W.P. Carey
                    School of Business with dual degrees in Digital Marketing
                    and Business Entrepreneurship, achieving Summa Cum Laude
                    honors and graduating at the top of his class.
                  </p>
                  <p className="text-md text-gray-600 leading-relaxed pl-4">
                    Eric has also helped creators grow their accounts from
                    scratch, generating hundreds of millions of views and
                    millions of followers with his strategic guidance. His
                    collaborations include top brands such as M&M's, Pepsi,
                    Ray-Ban Meta, Häagen-Dazs, Red Bull, and State Farm,
                    showcasing his ability to craft authentic, impactful
                    content.
                  </p>
                  <p className="text-md text-gray-600 leading-relaxed pl-4">
                    Eric's mission is to help brands and creators stand out,
                    grow authentically, and leverage social media for lasting
                    success.
                  </p>
                  <a
                    href="https://www.instagram.com/eric.suerez"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#2973B2] hover:text-blue-700 transition-colors pl-4"
                  >
                    <Instagram className="w-5 h-5" />
                    @eric.suerez
                  </a>
                </div>
              </div>
              <div className="flex-1 flex justify-center items-center">
                <div className="relative w-full max-w-lg ">
                  <div className="absolute -inset-4 rounded-[32px] opacity-50 blur-2xl" />
                  <Image
                    src="/eric.jpg"
                    alt="Eric Suerez"
                    height={500}
                    width={500}
                    className="relative object-cover rounded-3xl"
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-24"
            >
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center px-4 py-1.5 bg-blue-100 rounded-full text-sm font-medium text-[#2973B2]">
                  Co-Founder
                </div>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black ">
                  Meet Adam Vaserstein
                </h2>
                <div className="flex flex-col gap-y-4 relative">
                  <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-300 to-blue-600 rounded-full" />
                  <p className="text-md text-gray-600 leading-relaxed pl-4">
                    Adam Vaserstein is a social media strategist with a proven
                    track record of driving growth and creating impactful trends
                    behind the scenes. With expertise in filming, editing, and
                    production, Adam has been instrumental in helping brands and
                    creators grow to a combined following of over 10 million.
                    His behind-the-scenes work has contributed to some of the
                    biggest social media trends, collectively generating
                    billions of views across platforms.
                  </p>
                  <p className="text-md text-gray-600 leading-relaxed pl-4">
                    Adam's strengths lie in developing viral concepts, staying
                    ahead of trends, and executing strategies that ensure
                    maximum reach and engagement. Known for his keen eye for
                    what works online, he has become a go-to strategist for
                    brands and individuals looking to dominate the ever-evolving
                    digital landscape.
                  </p>
                  <a
                    href="http://instagram.com/adamvaserstein"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#2973B2] hover:text-blue-700 transition-colors pl-4"
                  >
                    <Instagram className="w-5 h-5" />
                    @adamvaserstein
                  </a>
                </div>
              </div>
              <div className="flex-1 flex justify-center items-center">
                <div className="relative w-full max-w-lg">
                  <div className="absolute -inset-4  rounded-[32px] opacity-50 blur-2xl" />
                  <Image
                    src="/adam.jpg"
                    alt="Adam Vaserstein"
                    height={500}
                    width={500}
                    className="relative object-cover rounded-3xl"
                  />
                </div>
              </div>
            </motion.div>
            <div className="flex justify-center items-center w-full md:my-6">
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
                  <Link
                    href="/work-with-us"
                    className="flex items-center gap-2"
                  >
                    Work with us
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* <CTASection /> */}
      {/* <FooterCTA/> */}
      <Footer />
    </div>
  );
}
