"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const apartmentSystems = [
  {
    category: "Access",
    name: "Smart Access",
    description:
      "Keyless entry with secure digital access for residents and guests.",
    icon: "🔐",
    gradient: "from-violet-500 to-blue-500",
  },
  {
    category: "Lighting",
    name: "Scene Lighting",
    description:
      "Personalized lighting scenes designed for mornings, evenings and entertainment.",
    icon: "💡",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    category: "Privacy",
    name: "Smart Curtains",
    description:
      "Motorized curtains that open and close automatically based on time and preference.",
    icon: "🪟",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    category: "Climate",
    name: "Climate Control",
    description:
      "Room-by-room temperature control designed around everyday comfort.",
    icon: "❄️",
    gradient: "from-cyan-400 to-blue-600",
  },
  {
    category: "Communication",
    name: "Video Intercom",
    description:
      "See and communicate with visitors before granting access to your apartment.",
    icon: "📹",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    category: "Automation",
    name: "Home Scenes",
    description:
      "One-touch automation that coordinates multiple systems around your routine.",
    icon: "⚡",
    gradient: "from-green-400 to-blue-500",
  },
];

const cardAnimation = {
  initial: {
    opacity: 0,
    scale: 0.85,
    y: 35,
  },

  whileInView: {
    opacity: 1,
    scale: 1,
    y: 0,
  },

  viewport: {
    amount: 0.4,
    once: false,
  },

  transition: {
    duration: 0.6,
    ease: [0.16, 1, 0.3, 1] as const,
  },

  whileHover: {
    scale: 1.03,
    y: -6,
  },
};

export default function PremiumApartmentPage() {
  return (
    <>
      <Navbar />

      <main className="bg-background text-text">

        {/* HERO */}
        <section className="py-16 sm:py-20 lg:py-24">
          <Container>

            <div className="mx-auto max-w-7xl">

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface sm:rounded-[2.5rem]">

                <div className="relative h-[65vh] min-h-[520px] w-full overflow-hidden sm:h-[70vh] lg:h-[720px]">

  {/* Premium Apartment Hero Image */}
  <img
    src="/images/projects/premium-apartment.jpg"
    alt="Premium luxury smart apartment interior"
    className="absolute inset-0 h-full w-full object-cover"
  />

  {/* Dark overlay for readable text */}
  <div className="absolute inset-0 bg-black/45" />

  <div className="absolute inset-0 flex items-center justify-center px-6 text-center sm:px-10">

                    <div className="max-w-4xl">

                      <p className="font-display text-[10px] font-semibold uppercase tracking-[0.4em] text-cyan-400 sm:text-xs sm:text-sm">
                        Residential Project
                      </p>

                      <h1 className="mt-5 font-display text-5xl font-extrabold leading-[0.92] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                        Premium
                        <br />
                        <span className="gradient-text">
                          Apartment
                        </span>
                      </h1>

                      <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8 lg:text-lg">
                        A modern connected apartment designed around
                        comfort, security and effortless everyday living.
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
                    Premium Apartment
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
                    Smart Living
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
                Connected Living
                <br />
                <span className="gradient-text">
                  Made Effortless
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Designed for modern urban living, this apartment
                brings lighting, security, climate and connected
                technology together into one seamless experience.
              </p>

            </div>

          </Container>
        </section>


        {/* STORY */}
        <section className="py-20 sm:py-24 lg:py-32">
          <Container>

            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

              {/* APARTMENT IMAGE */}
              <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-white/10 sm:min-h-[420px]">

                <img
  src="/images/projects/premium-apartment-story.jpg"
  alt="Luxury smart apartment interior"
  className="absolute inset-0 h-full w-full object-cover"
/>

                <div className="absolute inset-0 bg-black/20" />

              </div>


              {/* STORY TEXT */}
              <div>

                <p className="font-display text-xs font-semibold uppercase tracking-[0.35em] text-[var(--accent-2)]">
                  The Story
                </p>

                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  A Smarter Way
                  <br />
                  <span className="gradient-text">
                    To Live
                  </span>
                </h2>

                <p className="mt-6 text-sm leading-8 text-text-secondary sm:text-base">
                  Every system was selected to make everyday apartment
                  living simpler, more comfortable and more secure.
                </p>

                <p className="mt-5 text-sm leading-8 text-text-secondary sm:text-base">
                  From automated lighting and intelligent climate
                  control to secure access and connected monitoring,
                  everything works together without getting in the way.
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
                  The Apartment
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Explore the intelligent systems integrated throughout
                this connected apartment.
              </p>

            </div>

          </Container>
        </section>


        {/* PRODUCT SHOWCASE */}
        <section className="pb-20 sm:pb-24 lg:pb-32">
          <Container>

            <div className="mx-auto max-w-6xl">

              {/* SECTION HEADER */}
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
                  Explore the systems integrated throughout the Premium Apartment.
                </p>

              </div>


              {/* HORIZONTAL PRODUCT SCROLL */}
              <div className="overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

                <div className="flex w-max gap-5">

                  {apartmentSystems.map((system) => (

                    <motion.div
                      key={system.name}
                      {...cardAnimation}
                      className="glass w-[280px] shrink-0 overflow-hidden rounded-3xl sm:w-[320px]"
                    >

                      {/* CARD VISUAL */}
                      <div
                        className={`flex h-52 items-center justify-center bg-gradient-to-br ${system.gradient}`}
                      >

                        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 text-3xl backdrop-blur-sm">
                          {system.icon}
                        </div>

                      </div>


                      {/* CARD CONTENT */}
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


              {/* SCROLL HINT */}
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
                One Apartment.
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
                  Start Smarter
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Lighting and climate systems prepare the apartment
                  for the day automatically.
                </p>

              </div>


              <div className="glass rounded-3xl p-7 sm:p-8">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
                  Evening
                </p>

                <h3 className="mt-4 font-display text-xl font-bold">
                  Come Home
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  The apartment adapts lighting and climate to create
                  a comfortable environment when you return.
                </p>

              </div>


              <div className="glass rounded-3xl p-7 sm:p-8">

                <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">
                  Away
                </p>

                <h3 className="mt-4 font-display text-xl font-bold">
                  Stay Protected
                </h3>

                <p className="mt-4 text-sm leading-7 text-text-secondary">
                  Security remains active while unnecessary systems
                  reduce their energy usage.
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
                    {" "}Apartment
                  </span>
                </h2>

              </div>


              <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10 sm:min-h-[360px]">
  <img
    src="/images/projects/premium-apartment-gallery-1.jpg"
    alt="Premium smart apartment bedroom"
    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
  />

  <div className="absolute inset-0 bg-black/10" />
</div>
               <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/10 sm:min-h-[360px]">
  <img
    src="/images/projects/premium-apartment-gallery-2.jpg"
    alt="Luxury smart apartment kitchen and dining area"
    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
  />

  <div className="absolute inset-0 bg-black/10" />
</div>

                <div className="relative min-h-[240px] overflow-hidden rounded-3xl border border-white/10">
  <img
    src="/images/projects/premium-apartment-gallery-3.jpg"
    alt="Luxury smart apartment bathroom"
    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
  />

  <div className="absolute inset-0 bg-black/10" />
</div>
<div className="relative min-h-[240px] overflow-hidden rounded-3xl border border-white/10">
  <img
    src="/images/projects/premium-apartment-gallery-4.jpg"
    alt="Luxury smart apartment evening lounge and balcony"
    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
  />

  <div className="absolute inset-0 bg-black/10" />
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
                  Smart Apartment
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-text-secondary sm:text-base lg:text-lg">
                Let's design an intelligent living experience
                tailored around your apartment, your lifestyle
                and the way you want to live.
              </p>

              <div className="mt-9 flex justify-center">

                <a href="/book-consultation?service=Premium%20Apartment%20Automation">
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