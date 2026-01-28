"use client";

import { useState, useEffect } from "react";
import { StatCard } from "./ui/stat-card";
import { BrandLogo } from "./ui/brand-logo";
import { motion, useAnimationControls } from "framer-motion";
import { useMediaQuery } from "react-responsive";

import Marquee from "react-fast-marquee";

const stats = [
  { value: "3B+", label: "Views Generated" },
  { value: "100M+", label: "Brand Views" },
  { value: "20M+", label: "Amassed Followers" },
];

const brands = [
  { name: "M&M's", logo: "/mnms.png" },
  { name: "Discord", logo: "/discord.png" },
  { name: "Pepsi", logo: "/pepsi.png" },
  { name: "Rayban", logo: "/rayban.png" },
  { name: "Red Bull", logo: "/red-bull.png" },
  { name: "Careerist", logo: "/Careerist_logo.png" },
  { name: "C4 Energy", logo: "/c4-energy.png" },
  { name: "Epic Games", logo: "/Epic_Games_logo.svg.webp" },
  { name: "ESPN", logo: "/espn-logo-black-png.png" },
  { name: "Fortnite", logo: "/Fortnite-Logo-1.png" },
  { name: "Hellman's", logo: "/hellmans.png" },
];

const brands2 = [
  { name: "iHeart Radio", logo: "/iheart-radio.png" },
  { name: "Morgan and Morgan", logo: "/morgan-and-morgan.png" },
  { name: "OKX", logo: "/okx.png" },
  { name: "Photomath", logo: "/photomath.png" },
  { name: "Raising Canes", logo: "/raising-canes.png" },
  { name: "Rolling + Loud", logo: "/rolling_loud.png" },
  { name: "Super Bowl", logo: "/super-bowl.png" },
  { name: "Water Boy", logo: "/water-boy.png" },
  { name: "What do you MEME", logo: "/what-do-you-meme.png" },
];

function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function StatsSection() {
  const [shuffledBrands, setShuffledBrands] = useState(brands);
  const controlsLeft = useAnimationControls();
  const controlsRight = useAnimationControls();

  const isMobile = useMediaQuery({ maxWidth: 767 });

  useEffect(() => {
    setShuffledBrands(shuffleArray(brands));
    controlsLeft.start({
      x: "-200%",
      transition: {
        x: {
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
          duration: 30,
          ease: "linear",
        },
      },
    });

    controlsRight.start({
      x: "200%",
      transition: {
        x: {
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
          duration: 120,
          ease: "linear",
        },
      },
    });
  }, [controlsLeft, controlsRight]);

  return (
    <section className="pt-20 pb-10 overflow-hidden bg-gradient-to-t from-blue-500/20 to-blue-100/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Success Backed by Results
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 mb-16">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </div>

      {/* Full-width marquee section */}
      <div className="w-full overflow-hidden space-y-6">
        <Marquee className="w-full flex gap-x-8" direction="left" speed={40}>
          {[...brands, ...brands].map((brand, index) => (
            <BrandLogo className="mx-5" key={`left-${index}`} {...brand} />
          ))}
        </Marquee>

        <Marquee className="w-full flex gap-x-8" direction="right" speed={30}>
          {[...brands2, ...brands2].map((brand, index) => (
            <BrandLogo className="mx-5" key={`right-${index}`} {...brand} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
