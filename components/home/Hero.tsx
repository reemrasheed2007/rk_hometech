"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/ui/Button";
import ProductShowcase from "@/components/ProductShowcase";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [entered, setEntered] = useState(false);

  return (
    <section className="relative bg-background text-text">
      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div
            key="hero"
            exit={{ opacity: 0, transition: { duration: 1, ease: EASE } }}
            className="relative flex min-h-screen items-center justify-center overflow-hidden"
          >
            {/* Abstract architectural scene — sharpens on load */}
            <motion.div
              className="absolute inset-0"
              initial={{ filter: "blur(20px)", scale: 1.06 }}
              animate={{ filter: "blur(0px)", scale: 1 }}
              transition={{ duration: 2.6, ease: "easeOut" }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d] via-[#070707] to-black" />

              <div className="absolute left-1/2 top-[38%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,194,180,0.09),transparent_70%)]" />

              <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-white/[0.035] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />

              {/* faint architectural verticals */}
              <div className="absolute inset-0 flex justify-between px-8 opacity-[0.05] sm:px-16">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className="h-full w-px bg-white" />
                ))}
              </div>
            </motion.div>

            {/* Glass content panel — dissolves on entry */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{
                opacity: 0,
                scale: 1.08,
                filter: "blur(18px)",
                transition: { duration: 0.9, ease: EASE },
              }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
              className="glass relative mx-6 flex max-w-xl flex-col items-center rounded-[28px] border border-white/10 px-10 py-16 text-center sm:px-16"
            >
              <span className="mb-8 font-display text-xs uppercase tracking-[0.5em] text-text-secondary">
                RK HomeTech
              </span>

              <h1 className="font-display text-4xl font-light uppercase leading-[1.08] tracking-[0.02em] sm:text-5xl md:text-6xl">
                Your Dream Home
                <br />
                Begins Here
              </h1>

              <p className="mt-6 text-xs uppercase tracking-[0.32em] text-text-secondary sm:text-sm">
                Smart Energy &nbsp;•&nbsp; Pure Water &nbsp;•&nbsp; Modern Living
              </p>

              <div className="mt-12">
                <Button onClick={() => setEntered(true)}>
                  Begin Your Home Journey
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="showcase"
            initial={{ opacity: 0, filter: "blur(12px)" }}
            animate={{
              opacity: 1,
              filter: "blur(0px)",
              transition: { duration: 1.3, ease: EASE, delay: 0.15 },
            }}
          >
            <ProductShowcase />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}