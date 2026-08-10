"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-background text-text">

        {/* Hero */}
        <section className="relative overflow-hidden py-28">
          <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[var(--accent)]/20 blur-[140px]" />
          <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[var(--accent-2)]/20 blur-[140px]" />

          <Container className="relative">

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-4xl text-center"
            >
              <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                About RK HomeTech
              </p>

              <h1 className="mt-6 font-display text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
                Engineering Smarter
                <br />
                <span className="gradient-text">
                  Living Experiences
                </span>
              </h1>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-text-secondary">
                We design intelligent homes where automation,
                security and comfort work together beautifully.
                Every solution is built to simplify everyday life
                while delivering a premium living experience.
              </p>

              <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
                <Link href="/products">
                  <Button>
                    Explore Products
                  </Button>
                </Link>

                <Link href="/contact">
                  <Button variant="secondary">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>

          </Container>
        </section>

{/* Who We Are */}
<section className="py-24">
  <Container>
    <div className="grid items-center gap-16 lg:grid-cols-2">

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
          Who We Are
        </p>

        <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight lg:text-5xl">
          Smart Living
          <br />
          <span className="gradient-text">
            Designed Around You
          </span>
        </h2>

        <p className="mt-8 leading-8 text-text-secondary">
          RK HomeTech creates intelligent living spaces by combining
          automation, security and energy-efficient technologies into one
          seamless ecosystem.
        </p>

        <p className="mt-6 leading-8 text-text-secondary">
          Whether it's a modern apartment, luxury villa, office or commercial
          building, every installation is carefully designed to deliver comfort,
          convenience and complete peace of mind.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-6">

          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-3xl font-bold gradient-text">
              500+
            </h3>

            <p className="mt-2 text-sm text-text-secondary">
              Successful Installations
            </p>
          </div>

          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-3xl font-bold gradient-text">
              15K+
            </h3>

            <p className="mt-2 text-sm text-text-secondary">
              Connected Devices
            </p>
          </div>

        </div>

      </motion.div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        <div className="glass relative overflow-hidden rounded-[32px]">

          <div className="gradient-bg absolute inset-0 opacity-20" />

          <div className="flex h-[500px] items-center justify-center">

            <div className="text-center">

              <div className="mx-auto h-32 w-32 rounded-full border border-white/20 bg-white/5" />

              <p className="mt-8 text-text-secondary">
                Smart Home Lifestyle Image
              </p>

            </div>

          </div>

        </div>

      </motion.div>

    </div>
  </Container>
</section>
{/* Our Values */}
<section className="py-24">
  <Container>

    <div className="mx-auto max-w-3xl text-center">

      <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
        Our Values
      </p>

      <h2 className="mt-4 font-display text-4xl font-extrabold lg:text-5xl">
        Built on
        <span className="gradient-text"> Trust & Innovation</span>
      </h2>

      <p className="mt-6 text-lg leading-8 text-text-secondary">
        Everything we build is guided by innovation, reliability and a
        commitment to delivering exceptional smart home experiences.
      </p>

    </div>

    <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

      {[
        {
          title: "Innovation",
          text: "We constantly explore new technologies to build smarter homes.",
        },
        {
          title: "Security",
          text: "Protecting your family and property is always our priority.",
        },
        {
          title: "Reliability",
          text: "Premium products and dependable installations built to last.",
        },
        {
          title: "Customer First",
          text: "Every project is designed around your lifestyle and needs.",
        },
      ].map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: index * 0.1,
          }}
          whileHover={{
            y: -8,
            scale: 1.02,
          }}
          className="glass rounded-3xl p-8"
        >
          <div className="gradient-bg mb-6 h-14 w-14 rounded-2xl" />

          <h3 className="font-display text-xl font-bold">
            {item.title}
          </h3>

          <p className="mt-4 leading-7 text-text-secondary">
            {item.text}
          </p>

        </motion.div>
      ))}

    </div>

  </Container>
</section>
{/* Our Process */}
<section className="py-24">
  <Container>

    <div className="mx-auto max-w-3xl text-center">

      <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
        Our Process
      </p>

      <h2 className="mt-4 font-display text-4xl font-extrabold lg:text-5xl">
        From Vision
        <span className="gradient-text"> To Reality</span>
      </h2>

      <p className="mt-6 text-lg leading-8 text-text-secondary">
        Every project follows a proven process that ensures quality,
        transparency and a smooth experience from start to finish.
      </p>

    </div>

    <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

      {[
        {
          number: "01",
          title: "Consult",
          text: "Understand your home, lifestyle and requirements.",
        },
        {
          number: "02",
          title: "Design",
          text: "Create a personalized smart home solution.",
        },
        {
          number: "03",
          title: "Install",
          text: "Professional installation with precision.",
        },
        {
          number: "04",
          title: "Support",
          text: "Continuous assistance whenever you need it.",
        },
      ].map((step, index) => (
        <motion.div
          key={step.number}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: index * 0.12,
          }}
          className="relative glass rounded-3xl p-8"
        >
          <div className="font-display text-5xl font-bold text-white/10">
            {step.number}
          </div>

          <h3 className="mt-6 font-display text-2xl font-bold">
            {step.title}
          </h3>

          <p className="mt-4 leading-7 text-text-secondary">
            {step.text}
          </p>
        </motion.div>
      ))}

    </div>

  </Container>
</section>
{/* CTA */}
<section className="py-28">
  <Container>

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="glass overflow-hidden rounded-[32px] p-10 text-center sm:p-16"
    >
      <div className="mx-auto max-w-3xl">

        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
          Ready to Get Started?
        </p>

        <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          Let's Build Your
          <span className="gradient-text"> Smart Home</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-text-secondary">
          Whether you're upgrading a single room or designing an
          intelligent home from the ground up, we're here to help
          you every step of the way.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

          <Link href="/contact">
            <Button>
              Book Consultation
            </Button>
          </Link>

          <Link href="/products">
            <Button variant="secondary">
              Explore Products
            </Button>
          </Link>

        </div>

      </div>
    </motion.div>

  </Container>
</section>
      </main>

      <Footer />
    </>
  );
}