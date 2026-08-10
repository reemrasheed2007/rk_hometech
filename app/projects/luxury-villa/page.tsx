"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const cardAnimation = {
  initial: {
    opacity: 0.45,
    scale: 0.88,
    y: 20,
  },
  whileInView: {
    opacity: 1,
    scale: 1,
    y: 0,
  },
  viewport: {
    amount: 0.75,
    once: false,
  },
  transition: {
    duration: 0.55,
    ease: [0.16, 1, 0.3, 1] as const,
  },
  whileHover: {
    scale: 1.03,
    y: -6,
  },
};

export default function LuxuryVillaPage() {
  return (
    <>
      <Navbar />

      <main className="bg-background text-text">

        {/* HERO */}
        <section className="py-16 sm:py-20 lg:py-24">
          <Container>
            <div className="mx-auto max-w-7xl">

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface sm:rounded-[2.5rem]">

                <div className="relative h-[65vh] min-h-[520px] w-full sm:h-[70vh] lg:h-[720px]">

                  {/* HERO IMAGE */}
                  <img
                    src="/images/projects/luxury-villa.jpg"
                    alt="Luxury smart villa in Kerala"
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  {/* IMAGE OVERLAY */}
                  <div className="absolute inset-0 bg-black/40" />

                  <div className="absolute inset-0 flex items-center justify-center px-6 text-center sm:px-10">

                    <div className="max-w-4xl">

                      <p className="font-display text-[10px] font-semibold uppercase tracking-[0.4em] text-cyan-400 sm:text-xs sm:text-sm">
                        Residential Project
                      </p>

                      <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.92] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                        Luxury
                        <br />
                        <span className="gradient-text">
                          Villa
                        </span>
                      </h1>

                      <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8 lg:text-lg">
                        A cinematic smart home experience where intelligent
                        technology meets timeless luxury.
                      </p>

                      <div className="mt-9 flex justify-center">
                        <a href="#project-details">
                          <Button>
                            Explore The Project
                          </Button>
                        </a>
                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>
          </Container>
        </section>


        {/* PROJECT INFORMATION */}
        <section
          id="project-details"
          className="py-20 sm:py-24 lg:py-28"
        >
          <Container>

            <div className="glass mx-auto max-w-5xl rounded-3xl p-7 sm:p-10 md:p-12 lg:p-14">

              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-6">

                <div className="text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)] sm:text-xs">
                    Project Type
                  </p>

                  <p className="mt-2 font-display text-sm font-semibold sm:text-base">
                    Luxury Residence
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)] sm:text-xs">
                    Location
                  </p>

                  <p className="mt-2 font-display text-sm font-semibold sm:text-base">
                    Kerala, India
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)] sm:text-xs">
                    Scope
                  </p>

                  <p className="mt-2 font-display text-sm font-semibold sm:text-base">
                    Complete Automation
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)] sm:text-xs">
                    Systems
                  </p>

                  <p className="mt-2 font-display text-sm font-semibold sm:text-base">
                    6 Integrated
                  </p>
                </div>

              </div>

            </div>

          </Container>
        </section>


        {/* THE CONCEPT */}
        <section className="py-20 sm:py-24 lg:py-32">
          <Container>

            <div className="mx-auto max-w-4xl text-center">

              <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                The Concept
              </p>

              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                A Home That
                <br />
                <span className="gradient-text">
                  Thinks Ahead
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Designed for a modern family seeking effortless control
                without compromising the character of their home, this
                luxury villa brings lighting, security, climate,
                energy and connected living together into one
                intelligent experience.
              </p>

            </div>

          </Container>
        </section>


        {/* STORY */}
        <section className="py-20 sm:py-24 lg:py-32">
          <Container>

            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

              <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-white/10 sm:min-h-[420px]">
  <img
    src="/images/projects/luxury-villa-story.jpg"
    alt="Luxury smart villa interior"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/20" />
</div>

              <div>

                <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                  The Story
                </p>

                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  Technology That
                  <br />
                  <span className="gradient-text">
                    Disappears
                  </span>
                </h2>

                <p className="mt-6 text-sm leading-8 text-text-secondary sm:text-base">
                  Every system was carefully integrated into the villa
                  so that technology enhances the experience without
                  overwhelming the architecture.
                </p>

                <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
                  From the moment residents enter the property to the
                  moment they leave, intelligent systems work together
                  to create a safer, more comfortable and more
                  efficient home.
                </p>

              </div>

            </div>

          </Container>
        </section>


        {/* TECHNOLOGY INTRO */}
        <section className="py-20 sm:py-24 lg:py-32">
          <Container>

            <div className="mx-auto max-w-4xl text-center">

              <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                Integrated Technology
              </p>

              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Technology Behind
                <br />
                <span className="gradient-text">
                  The Space
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Explore the intelligent systems that come together
                to create one seamless smart home experience.
              </p>

            </div>

          </Container>
        </section>


        {/* PRODUCT SHOWCASE */}
        <section className="pb-20 sm:pb-24 lg:pb-32">
          <Container>

            <div className="mx-auto max-w-6xl">

              <div className="mb-10 text-center">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                  Integrated Technology
                </p>

                <h3 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl md:text-4xl">
                  Everything Working
                  <span className="gradient-text">
                    {" "}Together
                  </span>
                </h3>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">
                  Explore the systems integrated throughout the Luxury Villa.
                </p>

              </div>


              <div className="overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                <div className="flex w-max gap-5">

                  {/* SMART LOCK */}
                  <motion.div
                    {...cardAnimation}
                    className="glass w-[280px] shrink-0 overflow-hidden rounded-3xl sm:w-[320px]"
                  >

                    <div className="gradient-bg flex h-52 items-center justify-center">

                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-sm">

                        <span className="text-2xl">
                          🔒
                        </span>

                      </div>

                    </div>

                    <div className="p-6">

                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)]">
                        Access
                      </p>

                      <h4 className="mt-2 font-display text-xl font-bold">
                        Smart Lock
                      </h4>

                      <p className="mt-3 text-sm leading-6 text-text-secondary">
                        Secure biometric access with intelligent entry control.
                      </p>

                    </div>

                  </motion.div>


                  {/* SMART LIGHTING */}
                  <motion.div
                    {...cardAnimation}
                    className="glass w-[280px] shrink-0 overflow-hidden rounded-3xl sm:w-[320px]"
                  >

                    <div className="flex h-52 items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-400">

                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-sm">

                        <span className="text-2xl">
                          💡
                        </span>

                      </div>

                    </div>

                    <div className="p-6">

                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)]">
                        Lighting
                      </p>

                      <h4 className="mt-2 font-display text-xl font-bold">
                        Smart Lighting
                      </h4>

                      <p className="mt-3 text-sm leading-6 text-text-secondary">
                        Automated lighting scenes that adapt to every moment.
                      </p>

                    </div>

                  </motion.div>


                  {/* SMART SECURITY */}
                  <motion.div
                    {...cardAnimation}
                    className="glass w-[280px] shrink-0 overflow-hidden rounded-3xl sm:w-[320px]"
                  >

                    <div className="flex h-52 items-center justify-center bg-gradient-to-br from-violet-500 to-pink-500">

                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-sm">

                        <span className="text-2xl">
                          🛡️
                        </span>

                      </div>

                    </div>

                    <div className="p-6">

                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)]">
                        Protection
                      </p>

                      <h4 className="mt-2 font-display text-xl font-bold">
                        Smart Security
                      </h4>

                      <p className="mt-3 text-sm leading-6 text-text-secondary">
                        Intelligent surveillance and real-time security monitoring.
                      </p>

                    </div>

                  </motion.div>


                  {/* CLIMATE CONTROL */}
                  <motion.div
                    {...cardAnimation}
                    className="glass w-[280px] shrink-0 overflow-hidden rounded-3xl sm:w-[320px]"
                  >

                    <div className="flex h-52 items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600">

                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-sm">

                        <span className="text-2xl">
                          ❄️
                        </span>

                      </div>

                    </div>

                    <div className="p-6">

                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)]">
                        Comfort
                      </p>

                      <h4 className="mt-2 font-display text-xl font-bold">
                        Climate Control
                      </h4>

                      <p className="mt-3 text-sm leading-6 text-text-secondary">
                        Intelligent temperature control for effortless comfort.
                      </p>

                    </div>

                  </motion.div>


                  {/* SMART ENERGY */}
                  <motion.div
                    {...cardAnimation}
                    className="glass w-[280px] shrink-0 overflow-hidden rounded-3xl sm:w-[320px]"
                  >

                    <div className="flex h-52 items-center justify-center bg-gradient-to-br from-green-400 to-blue-500">

                      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-sm">

                        <span className="text-2xl">
                          ⚡
                        </span>

                      </div>

                    </div>

                    <div className="p-6">

                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)]">
                        Efficiency
                      </p>

                      <h4 className="mt-2 font-display text-xl font-bold">
                        Smart Energy
                      </h4>

                      <p className="mt-3 text-sm leading-6 text-text-secondary">
                        Monitor and optimize the villa's energy consumption.
                      </p>

                    </div>

                  </motion.div>

                </div>

              </div>

              <p className="mt-5 text-center text-xs uppercase tracking-[0.25em] text-text-secondary">
                ← Swipe or scroll →
              </p>

            </div>

          </Container>
        </section>


        {/* EXPERIENCE */}
        <section className="py-20 sm:py-24 lg:py-32">
          <Container>

            <div className="mx-auto max-w-4xl text-center">

              <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                The Experience
              </p>

              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                One Home.
                <br />
                <span className="gradient-text">
                  One Experience.
                </span>
              </h2>

            </div>


            <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">

              <div className="glass rounded-3xl p-7 sm:p-8">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
                  Morning
                </p>

                <h3 className="mt-4 font-display text-xl font-bold">
                  Wake Up Smarter
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Lighting, climate and connected systems prepare
                  the home for the day automatically.
                </p>

              </div>


              <div className="glass rounded-3xl p-7 sm:p-8">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
                  Evening
                </p>

                <h3 className="mt-4 font-display text-xl font-bold">
                  Set The Mood
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Lighting scenes and climate settings adapt to
                  create the perfect environment for relaxing or
                  entertaining.
                </p>

              </div>


              <div className="glass rounded-3xl p-7 sm:p-8">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
                  Away
                </p>

                <h3 className="mt-4 font-display text-xl font-bold">
                  Leave With Confidence
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Security activates, unnecessary systems switch
                  off and the home remains intelligently monitored.
                </p>

              </div>

            </div>

          </Container>
        </section>


        {/* GALLERY */}
        <section className="py-20 sm:py-24 lg:py-32">
          <Container>

            <div className="mx-auto max-w-6xl">

              <div className="text-center">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                  Gallery
                </p>

                <h2 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">
                  Inside The
                  <span className="gradient-text">
                    {" "}Villa
                  </span>
                </h2>

              </div>


              <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10 sm:min-h-[360px]">
  <img
    src="/images/projects/luxury-villa-gallery-1.jpg"
    alt="Luxury villa smart entrance with smart lock"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/15" />
</div>

                <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10 sm:min-h-[360px]">
  <img
    src="/images/projects/luxury-villa-gallery-2.jpg"
    alt="Luxury villa smart lighting"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/15" />
</div>

                <div className="relative min-h-[240px] overflow-hidden rounded-3xl border border-white/10">
  <img
    src="/images/projects/luxury-villa-gallery-3.jpg"
    alt="Luxury villa smart security system"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/15" />
</div>

                <div className="relative min-h-[240px] overflow-hidden rounded-3xl border border-white/10">
  <img
    src="/images/projects/luxury-villa-gallery-4.jpg"
    alt="Luxury villa smart climate control"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/15" />
</div>

              </div>

            </div>

          </Container>
        </section>


        {/* CTA */}
        <section className="py-24 sm:py-28 lg:py-32">
          <Container>

            <div className="mx-auto max-w-4xl text-center">

              <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Build Your Own
                <br />
                <span className="gradient-text">
                  Smart Home
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Let's design an intelligent living experience
                tailored around your home, your lifestyle and the
                way you want to live.
              </p>

              <div className="mt-9 flex justify-center">
  <a href="/book-consultation">
    <Button>
      Book A Consultation
    </Button>
  </a>
</div>

            </div>

          </Container>
        </section>

      </main>

      <Footer />
    </>
  );
}