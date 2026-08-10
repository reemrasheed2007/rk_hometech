"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

const products = [
  {
    name: "Smart Lock",
    desc: "Secure biometric and app-controlled access.",
    link: "/products/smart-locks",
  },
  {
    name: "Smart Lighting",
    desc: "Control lighting from anywhere instantly.",
    link: "/products/lighting",
  },
  {
    name: "Smart Security",
    desc: "AI-powered monitoring with real-time alerts.",
    link: "/products/security",
  },
  {
    name: "Home Automation",
    desc: "The brain of your connected smart home.",
    link: "/products/automation",
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Products() {
  return (
    <section className="min-h-screen w-full bg-background text-text">
      <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col justify-center px-6 py-24 sm:px-10 lg:px-16 xl:px-20">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto mb-14 max-w-4xl text-center sm:mb-16"
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
            Products
          </p>

          <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Built For{" "}
            <span className="gradient-text">
              Tomorrow
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
            Discover intelligent devices engineered for modern,
            secure and connected living.
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {products.map((product, index) => (
            <Link
              key={product.name}
              href={product.link}
              className="group block"
            >
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: EASE,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="glass flex h-full min-h-[360px] flex-col overflow-hidden rounded-3xl border border-white/10 transition-all duration-300"
              >
                {/* Image placeholder */}
                <div className="gradient-bg flex h-44 w-full shrink-0 items-center justify-center sm:h-48">
                  <div className="h-16 w-16 rounded-full border-2 border-white/40 transition-transform duration-500 group-hover:scale-110" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-lg font-bold sm:text-xl">
                    {product.name}
                  </h3>

                  <p className="mt-3 flex-grow text-sm leading-6 text-text-secondary">
                    {product.desc}
                  </p>

                  <div className="mt-6">
                    <Button
                      variant="secondary"
                      className="w-full"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}