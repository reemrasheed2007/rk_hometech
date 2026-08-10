"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Cpu,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Advanced Security",
    description:
      "Protect your home with smart locks, surveillance, and intelligent access control.",
  },
  {
    icon: Cpu,
    title: "Smart Automation",
    description:
      "Automate lighting, climate, and appliances with seamless intelligent control.",
  },
  {
    icon: Smartphone,
    title: "Remote Control",
    description:
      "Manage every connected device from anywhere using one powerful mobile app.",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Features() {
  return (
    <section className="min-h-screen w-full bg-[#050505] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 py-24 sm:px-8 lg:px-12">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto mb-14 max-w-4xl text-center sm:mb-20"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Why RK HomeTech
          </p>

          <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-7xl">
            Technology That
            <br />
            <span className="gradient-text">
              Works For You
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            Every RK HomeTech solution is engineered to make your home
            smarter, safer and more connected.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: EASE,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="glass flex min-h-[280px] flex-col rounded-3xl border border-white/10 p-7 transition-all duration-300 sm:min-h-[300px] sm:p-8"
              >
                <div className="mb-8 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10">
                  <Icon
                    size={32}
                    strokeWidth={1.5}
                    className="text-cyan-400"
                  />
                </div>

                <h3 className="font-display text-xl font-bold sm:text-2xl">
                  {feature.title}
                </h3>

                <p className="mt-5 flex-grow text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}