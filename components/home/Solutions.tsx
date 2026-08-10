"use client";


import { motion } from "framer-motion";
import {
  Sun,
  Droplets,
  Flame,
  ChefHat,
  BatteryCharging,
  Cpu,
} from "lucide-react";

const solutions = [
  {
    title: "Solar Energy",
    description: "Intelligent solar systems for Indian homes.",
    icon: Sun,
    gradient: "from-violet-500 to-blue-500",
  },
  {
    title: "Water Purification",
    description: "Pure, mineral-balanced water on tap.",
    icon: Droplets,
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    title: "Smart Geysers",
    description: "Instant hot water, app controlled.",
    icon: Flame,
    gradient: "from-pink-500 to-purple-500",
  },
  {
    title: "Kitchen Solutions",
    description: "Premium appliances for modern cooking.",
    icon: ChefHat,
    gradient: "from-orange-400 to-pink-500",
  },
  {
    title: "Power Backup",
    description: "Uninterrupted power, stored smartly.",
    icon: BatteryCharging,
    gradient: "from-green-400 to-blue-500",
  },
  {
    title: "Smart Home Technology",
    description: "One system, every room, automated.",
    icon: Cpu,
    gradient: "from-purple-500 to-pink-500",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Solutions() {
  return (
    <section className="min-h-screen bg-background px-4 py-24 text-text sm:px-6 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-[1600px] flex-col justify-center">

        {/* Heading */}
        <div className="mx-auto w-full max-w-6xl text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-[var(--accent-2)] sm:text-sm">
            The Collection
          </p>

          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
            Explore Our{" "}
            <span className="gradient-text">Solutions</span>
          </h2>

          <p className="mx-auto mt-6 w-full max-w-4xl text-sm leading-7 text-text-secondary sm:text-base sm:leading-8 lg:text-lg">
            Intelligent solutions designed to make every part of your home
            smarter, safer and more efficient.
          </p>
        </div>

        {/* Solution Cards */}
        <div className="mx-auto mt-16 grid w-full grid-cols-1 gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: EASE,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.015,
                }}
                className="glass overflow-hidden rounded-3xl transition-all duration-300 hover:border-white/20"
              >
                {/* Visual Area */}
                <div
                  className={`flex h-48 items-center justify-center bg-gradient-to-br ${solution.gradient} sm:h-52 lg:h-56`}
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur-sm">
                    <Icon
                      size={38}
                      strokeWidth={1.5}
                      className="text-white"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7 lg:p-8">
                  <h3 className="font-display text-xl font-bold sm:text-2xl">
                    {solution.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-text-secondary sm:text-base">
                    {solution.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}