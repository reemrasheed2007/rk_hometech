"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import { useSearchParams } from "next/navigation";

export default function BookConsultationPage() {
  const searchParams = useSearchParams();

  const service =
    searchParams.get("service") || "Smart Home Automation";

  const whatsappMessage = `Hi RK HOMETECH, I'm interested in your ${service} solution. I'd like to discuss booking an installation and learn more about the available options.`;

  const whatsappUrl = `https://wa.me/919590676606?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background text-text">

        {/* HERO */}
        <section className="relative overflow-hidden py-24 sm:py-32 lg:py-40">

          <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

          <Container>

            <div className="relative mx-auto max-w-4xl text-center">

              <p className="font-display text-xs font-semibold uppercase tracking-[0.4em] text-[var(--accent-2)] sm:text-sm">
                Book An Installation
              </p>

              <h1 className="mt-6 font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
                Let's Talk About
                <br />
                <span className="gradient-text">
                  Your Project
                </span>
              </h1>

              <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                You're interested in:
              </p>

              <p className="mt-3 font-display text-xl font-bold sm:text-2xl">
                {service}
              </p>

            </div>


            {/* CONTACT OPTIONS */}
            <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-2">

              {/* CALL */}
              <a
                href="tel:+919590676606"
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/[0.06] sm:p-10"
              >

                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl transition duration-500 group-hover:bg-cyan-500/20" />

                <div className="relative">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-2xl">
                    📞
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
                    Fastest Response
                  </p>

                  <h2 className="mt-3 font-display text-3xl font-bold">
                    Call RK HOMETECH
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    Speak directly with us about your project,
                    requirements or installation.
                  </p>

                  <div className="mt-8 flex items-center justify-between">

                    <span className="font-display text-lg font-semibold">
                      +91 95906 76606
                    </span>

                    <span className="text-xl transition duration-300 group-hover:translate-x-2">
                      →
                    </span>

                  </div>

                </div>

              </a>


              {/* WHATSAPP */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-green-400/40 hover:bg-white/[0.06] sm:p-10"
              >

                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-green-500/10 blur-3xl transition duration-500 group-hover:bg-green-500/20" />

                <div className="relative">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 text-2xl">
                    💬
                  </div>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-green-400">
                    Quick Enquiry
                  </p>

                  <h2 className="mt-3 font-display text-3xl font-bold">
                    WhatsApp Us
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    Start a conversation with RK HOMETECH
                    about your {service} project.
                  </p>

                  <div className="mt-8 flex items-center justify-between">

                    <span className="font-display text-lg font-semibold">
                      Start Chat
                    </span>

                    <span className="text-xl transition duration-300 group-hover:translate-x-2">
                      →
                    </span>

                  </div>

                </div>

              </a>

            </div>


            {/* EMAIL */}
            <div className="mx-auto mt-10 max-w-5xl">

              <a
                href="mailto:reemspace27@gmail.com"
                className="group flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/10 bg-white/[0.02] px-8 py-7 transition duration-500 hover:border-white/20 hover:bg-white/[0.04] sm:flex-row"
              >

                <div>

                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary">
                    Prefer Email?
                  </p>

                  <p className="mt-2 font-display text-lg font-semibold">
                    reemspace27@gmail.com
                  </p>

                </div>

                <span className="text-sm font-semibold transition duration-300 group-hover:translate-x-1">
                  Send an Email →
                </span>

              </a>

            </div>


            {/* BACK */}
            <div className="mt-14 text-center">

              <a
                href="/"
                className="text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary transition hover:text-white"
              >
                ← Back To Website
              </a>

            </div>

          </Container>

        </section>

      </main>

      <Footer />
    </>
  );
}