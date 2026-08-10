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
import Container from "@/components/ui/Container";

const showcaseProducts = [
  {
    icon: Sun,
    title: "Solar Energy",
    desc: "Intelligent solar systems for Indian homes.",
    gradient: "from-[#8b5cf6] to-[#3b82f6]",
  },
  {
    icon: Droplets,
    title: "Water Purification",
    desc: "Pure, mineral-balanced water on tap.",
    gradient: "from-[#3b82f6] to-[#06b6d4]",
  },
  {
    icon: Flame,
    title: "Smart Geysers",
    desc: "Instant hot water, app controlled.",
    gradient: "from-[#ec4899] to-[#8b5cf6]",
  },
  {
    icon: ChefHat,
    title: "Kitchen Solutions",
    desc: "Premium appliances for modern cooking.",
    gradient: "from-[#f59e0b] to-[#ec4899]",
  },
  {
    icon: BatteryCharging,
    title: "Power Backup",
    desc: "Uninterrupted power, stored smartly.",
    gradient: "from-[#22c55e] to-[#3b82f6]",
  },
  {
    icon: Cpu,
    title: "Smart Home Technology",
    desc: "One system, every room, automated.",
    gradient: "from-[#8b5cf6] to-[#ec4899]",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProductShowcase() {
  return (
    <section className="min-h-screen bg-background py-24 sm:py-28 lg:py-32">
      <Container>
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            The Collection
          </p>

          <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Explore Our{" "}
            <span className="gradient-text">Solutions</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
            Intelligent technology designed to make every part of your home
            smarter, safer and more connected.
          </p>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {showcaseProducts.map((product, index) => {
            const Icon = product.icon;

            return (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: EASE,
                }}
                whileHover={{
                  y: -8,
                }}
                className="glass overflow-hidden rounded-3xl border border-white/10"
              >
                {/* Visual */}
                <div
                  className={`flex h-44 items-center justify-center bg-gradient-to-br sm:h-48 lg:h-52 ${product.gradient}`}
                >
                  <Icon
                    className="h-11 w-11 text-white sm:h-12 sm:w-12"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Text */}
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-lg font-semibold sm:text-xl">
                    {product.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-text-secondary sm:text-base">
                    {product.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}