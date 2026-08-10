"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const projects = [
  {
    name: "Luxury Villa",
    category: "Residential",
    description:
      "Complete smart home automation including lighting, surveillance, smart locking, climate control and mobile connectivity.",
    link: "/projects/luxury-villa",
    image: "/images/projects/luxury-villa.jpg",
  },
  {
    name: "Premium Apartment",
    category: "Residential",
    description:
      "A connected living environment designed around comfort, security and effortless everyday control.",
    link: "/projects/premium-apartment",
    image: "/images/projects/premium-apartment.jpg",
  },
  {
    name: "Corporate Office",
    category: "Commercial",
    description:
      "Intelligent automation and security systems designed for modern professional environments.",
    link: "/projects/corporate-office",
    image:"/images/projects/corporate-office.jpg"
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-background text-text">

        {/* HERO */}
        <section className="py-20 sm:py-24 md:py-28 lg:py-32">
          <Container>
            <div className="mx-auto max-w-4xl text-center">

              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)] sm:text-xs sm:tracking-[0.35em]">
                Our Projects
              </p>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] sm:mt-6 sm:text-5xl md:text-6xl lg:text-7xl">
                Engineering
                <br />
                <span className="gradient-text">
                  Smart Spaces
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-text-secondary sm:mt-8 sm:text-base sm:leading-8 md:text-lg">
                Discover how RK HomeTech transforms homes,
                villas, apartments and commercial spaces into
                intelligent environments through premium
                automation and security.
              </p>

            </div>
          </Container>
        </section>

        {/* PROJECTS */}
        <section className="pb-20 sm:pb-24 md:pb-28 lg:pb-32">
          <Container>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">

              {projects.map((project, index) => (
                <motion.article
                  key={project.name}
                  initial={{
                    opacity: 0,
                    y: 60,
                    scale: 0.96,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.25,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.12,
                    ease: EASE,
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.015,
                  }}
                  className="glass flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300"
                >

                  {/* PROJECT IMAGE */}
                  <div className="h-48 w-full overflow-hidden sm:h-56 md:h-64">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.name}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    ) : (
                      <div className="gradient-bg h-full w-full" />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7 md:p-8">

                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)] sm:text-xs sm:tracking-[0.3em]">
                      {project.category}
                    </p>

                    <h2 className="mt-3 font-display text-xl font-bold sm:text-2xl">
                      {project.name}
                    </h2>

                    <p className="mt-4 flex-1 text-sm leading-7 text-text-secondary sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-7">
                      <Link
                        href={project.link}
                        className="block w-full"
                      >
                        <Button
                          variant="secondary"
                          className="w-full"
                        >
                          View Project
                        </Button>
                      </Link>
                    </div>

                  </div>

                </motion.article>
              ))}

            </div>

          </Container>
        </section>

        {/* STATS */}
        <section className="pb-20 sm:pb-24 md:pb-28">
          <Container>

            <div className="glass rounded-3xl p-7 sm:p-10 md:rounded-[40px] md:p-14 lg:p-16">

              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-10 lg:grid-cols-4">

                <div className="text-center">
                  <h2 className="gradient-text font-display text-3xl font-black sm:text-4xl md:text-5xl">
                    500+
                  </h2>
                  <p className="mt-2 text-xs text-text-secondary sm:mt-3 sm:text-sm">
                    Projects Completed
                  </p>
                </div>

                <div className="text-center">
                  <h2 className="gradient-text font-display text-3xl font-black sm:text-4xl md:text-5xl">
                    50+
                  </h2>
                  <p className="mt-2 text-xs text-text-secondary sm:mt-3 sm:text-sm">
                    Cities
                  </p>
                </div>

                <div className="text-center">
                  <h2 className="gradient-text font-display text-3xl font-black sm:text-4xl md:text-5xl">
                    15K+
                  </h2>
                  <p className="mt-2 text-xs text-text-secondary sm:mt-3 sm:text-sm">
                    Happy Clients
                  </p>
                </div>

                <div className="text-center">
                  <h2 className="gradient-text font-display text-3xl font-black sm:text-4xl md:text-5xl">
                    99%
                  </h2>
                  <p className="mt-2 text-xs text-text-secondary sm:mt-3 sm:text-sm">
                    Satisfaction
                  </p>
                </div>

              </div>

            </div>

          </Container>
        </section>

        {/* CTA */}
        <section className="pb-24 sm:pb-28 md:pb-32">
          <Container>

            <div className="mx-auto max-w-4xl text-center">

              <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                Ready To Build Your{" "}
                <span className="gradient-text">
                  Smart Home?
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-text-secondary sm:mt-6 sm:text-base sm:leading-8 md:text-lg">
                Whether you're building a new home or upgrading
                an existing one, our experts are here to help you
                create the perfect smart living experience.
              </p>

              <div className="mt-8 flex justify-center sm:mt-10">
                <a href="/book-consultation">
                  <Button>
                    Book Consultation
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