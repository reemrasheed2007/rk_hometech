"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const systems = [
  {
    category: "Security",
    name: "Smart Access",
    description:
      "Secure employee and visitor access with intelligent entry control and permission management.",
    icon: "🔐",
    gradient: "gradient-bg",
  },
  {
    category: "Collaboration",
    name: "Meeting Room Automation",
    description:
      "Coordinate meeting rooms, displays, lighting and climate for seamless presentations and collaboration.",
    icon: "🖥️",
    gradient: "bg-gradient-to-br from-violet-500 to-blue-600",
  },
  {
    category: "Productivity",
    name: "Smart Lighting",
    description:
      "Adaptive lighting scenes for focused work, meetings, presentations and collaborative spaces.",
    icon: "💡",
    gradient: "bg-gradient-to-br from-blue-500 to-cyan-400",
  },
  {
    category: "Comfort",
    name: "Climate Control",
    description:
      "Intelligent zone-based temperature management that keeps every workspace comfortable and efficient.",
    icon: "❄️",
    gradient: "bg-gradient-to-br from-cyan-500 to-blue-600",
  },
  {
    category: "Protection",
    name: "Workplace Security",
    description:
      "Connected surveillance and real-time monitoring designed to protect employees and business assets.",
    icon: "🛡️",
    gradient: "bg-gradient-to-br from-violet-500 to-pink-500",
  },
  {
    category: "Efficiency",
    name: "Energy Management",
    description:
      "Monitor and optimize energy consumption across workspaces, meeting rooms and common areas.",
    icon: "⚡",
    gradient: "bg-gradient-to-br from-green-400 to-blue-500",
  },
];

export default function CorporateOfficePage() {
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

  <img
    src="/images/projects/corporate-office.jpg"
    alt="Luxury smart corporate office"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute inset-0 flex items-center justify-center px-6 text-center sm:px-10">

                    <div className="max-w-4xl">

                      <p className="font-display text-[10px] font-semibold uppercase tracking-[0.4em] text-cyan-400 sm:text-xs sm:text-sm">
                        Commercial Project
                      </p>

                      <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.92] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                        Corporate
                        <br />
                        <span className="gradient-text">
                          Office
                        </span>
                      </h1>

                      <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8 lg:text-lg">
                        A futuristic workplace where intelligent automation,
                        security and connected technology work together.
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
                    Corporate Office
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
                    Office Automation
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
                A Workplace That
                <br />
                <span className="gradient-text">
                  Thinks Ahead
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Designed for modern teams, this intelligent office brings
                access control, meeting room automation, lighting,
                security, climate and energy management together into
                one seamless workplace experience.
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
    src="/images/projects/corporate-office-story.jpg"
    alt="Smart corporate office interior"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/15" />

</div>

              <div>

                <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                  The Story
                </p>

                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  Technology That
                  <br />
                  <span className="gradient-text">
                    Works For You
                  </span>
                </h2>

                <p className="mt-6 text-sm leading-8 text-text-secondary sm:text-base">
                  Every system was designed to support productivity,
                  security and comfort without creating unnecessary
                  complexity for employees.
                </p>

                <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
                  From intelligent access when employees arrive to
                  automated meeting rooms, lighting, climate and
                  security throughout the day, the office continuously
                  adapts to its occupants.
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
                  The Workplace
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Intelligent infrastructure designed around the way
                modern businesses operate.
              </p>

            </div>

          </Container>
        </section>


        {/* CORPORATE SYSTEMS */}
        <section className="pb-20 sm:pb-24 lg:pb-32">
          <Container>

            <div className="mx-auto max-w-6xl">

              <div className="mb-10 text-center">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                  Workplace Systems
                </p>

                <h3 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl md:text-4xl">
                  Intelligent Infrastructure
                  <span className="gradient-text">
                    {" "}For Business
                  </span>
                </h3>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-text-secondary sm:text-base">
                  Connected systems designed to improve productivity,
                  security, comfort and operational efficiency.
                </p>

              </div>


              {/* HORIZONTAL SYSTEM SCROLL */}
              <div className="overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                <div className="flex w-max gap-5">

                  {systems.map((system, index) => (

                    <motion.div
                      key={system.name}
                      initial={{
                        opacity: 0.45,
                        scale: 0.88,
                        y: 20,
                      }}
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                      }}
                      viewport={{
                        amount: 0.75,
                        once: false,
                      }}
                      transition={{
                        duration: 0.55,
                        delay: index * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        scale: 1.03,
                        y: -6,
                      }}
                      className="glass w-[280px] shrink-0 overflow-hidden rounded-3xl sm:w-[320px]"
                    >

                      <div
                        className={`${system.gradient} flex h-52 items-center justify-center`}
                      >

                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-sm">

                          <span className="text-2xl">
                            {system.icon}
                          </span>

                        </div>

                      </div>

                      <div className="p-6">

                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)]">
                          {system.category}
                        </p>

                        <h4 className="mt-2 font-display text-xl font-bold">
                          {system.name}
                        </h4>

                        <p className="mt-3 text-sm leading-6 text-text-secondary">
                          {system.description}
                        </p>

                      </div>

                    </motion.div>

                  ))}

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
                One Office.
                <br />
                <span className="gradient-text">
                  One Intelligent Experience.
                </span>
              </h2>

            </div>


            <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">

              <div className="glass rounded-3xl p-7 sm:p-8">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
                  Arrival
                </p>

                <h3 className="mt-4 font-display text-xl font-bold">
                  Enter Smarter
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Employees and authorized visitors enter through
                  intelligent access systems while the office prepares
                  itself for the working day.
                </p>

              </div>


              <div className="glass rounded-3xl p-7 sm:p-8">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
                  Work
                </p>

                <h3 className="mt-4 font-display text-xl font-bold">
                  Focus Better
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Lighting, meeting rooms and climate systems adapt
                  throughout the day to create a comfortable and
                  productive environment.
                </p>

              </div>


              <div className="glass rounded-3xl p-7 sm:p-8">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
                  Departure
                </p>

                <h3 className="mt-4 font-display text-xl font-bold">
                  Leave Secure
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Security systems activate and unnecessary systems
                  switch off automatically when the office closes.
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
                    {" "}Office
                  </span>
                </h2>

              </div>


              <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10 sm:min-h-[360px]">

  <img
    src="/images/projects/corporate-office-gallery-1.jpg"
    alt="Smart corporate office technology"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/15" />

</div>

                <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10 sm:min-h-[360px]">

  <img
    src="/images/projects/corporate-office-gallery-2.jpg"
    alt="Smart corporate meeting room"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/15" />

</div>
                <div className="relative min-h-[240px] overflow-hidden rounded-3xl border border-white/10">

  <img
    src="/images/projects/corporate-office-gallery-3.jpg"
    alt="Smart office control panel"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-black/15" />

</div>

                <div className="relative min-h-[240px] overflow-hidden rounded-3xl border border-white/10">

  <img
    src="/images/projects/corporate-office-gallery-4.jpg"
    alt="Luxury smart executive office"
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
                Build A Smarter
                <br />
                <span className="gradient-text">
                  Workplace
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Let's design an intelligent workplace tailored around
                your team, your operations and the way your business works.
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