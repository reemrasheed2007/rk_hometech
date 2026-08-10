"use client";

import { FormEvent, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const whatsappNumber = "919590676606";

    const whatsappMessage = `
Hello RK HOMETECH,

I would like to make an enquiry.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
    `.trim();

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      <Navbar />

      <main className="bg-black text-white">

        {/* HERO */}
        <section className="mx-auto max-w-7xl px-6 py-24 text-center">
          <p className="uppercase tracking-[0.4em] text-cyan-400">
            CONTACT RK HOMETECH
          </p>

          <h1 className="mt-6 text-5xl font-black uppercase md:text-7xl">
            Let's Build
            <br />
            Something Smart
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            Have a project in mind? We'd love to help you create the perfect
            smart home or commercial automation solution.
          </p>
        </section>


        {/* CONTACT SECTION */}
        <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 lg:grid-cols-2">

          {/* CONTACT INFORMATION */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

            <h2 className="text-3xl font-bold uppercase">
              Contact Information
            </h2>

            <div className="mt-10 space-y-8">

              {/* ADDRESS */}
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                  Address
                </p>

                <p className="mt-3 leading-7 text-gray-400">
                  RK HOMETECH
                  <br />
                  13/2/306, Ramachandra Nagar
                  <br />
                  New Town, Anantapur
                  <br />
                  Andhra Pradesh – 515001
                </p>

                <a
                  href="https://maps.app.goo.gl/FiZcL3hvHFZ6ZUVb9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  View Location on Google Maps →
                </a>
              </div>


              {/* PHONE */}
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                  Phone
                </p>

                <a
                  href="tel:+919590676606"
                  className="mt-3 block text-gray-400 transition hover:text-white"
                >
                  +91 95906 76606
                </a>
              </div>


              {/* EMAIL */}
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                  Email
                </p>

                <a
                  href="mailto:reemspace27@gmail.com"
                  className="mt-3 block text-gray-400 transition hover:text-white"
                >
                  reemspace27@gmail.com
                </a>
              </div>


              {/* WHATSAPP */}
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                  WhatsApp
                </p>

                <a
                  href="https://wa.me/919590676606"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-gray-400 transition hover:text-white"
                >
                  Chat with RK HOMETECH →
                </a>
              </div>

            </div>
          </div>


          {/* SEND MESSAGE */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

            <h2 className="text-3xl font-bold uppercase">
              Send a Message
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              Fill in the details below and your enquiry will open directly
              in WhatsApp.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6"
            >

              {/* NAME */}
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-black px-5 py-4 text-white placeholder:text-gray-600 outline-none transition focus:border-cyan-400"
              />


              {/* EMAIL */}
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-black px-5 py-4 text-white placeholder:text-gray-600 outline-none transition focus:border-cyan-400"
              />


              {/* SUBJECT */}
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-black px-5 py-4 text-white placeholder:text-gray-600 outline-none transition focus:border-cyan-400"
              />


              {/* MESSAGE */}
              <textarea
                rows={6}
                placeholder="Your Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-black px-5 py-4 text-white placeholder:text-gray-600 outline-none transition focus:border-cyan-400"
              />


              {/* BUTTON */}
              <button
                type="submit"
                className="w-full rounded-xl bg-cyan-400 py-4 font-semibold text-black transition hover:bg-cyan-300"
              >
                Send Enquiry on WhatsApp →
              </button>

            </form>

          </div>

        </section>


        {/* GOOGLE MAPS */}
        <section className="mx-auto max-w-7xl px-6 pb-24">

          <div className="mb-8 text-center">

            <p className="text-sm uppercase tracking-[0.4em] text-cyan-400">
              Find Us
            </p>

            <h2 className="mt-4 text-3xl font-bold uppercase md:text-5xl">
              Our Location
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              Visit RK HOMETECH in New Town, Anantapur, Andhra Pradesh.
            </p>

          </div>


          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">

            <iframe
              src="https://www.google.com/maps?q=13%2F2%2F306%2C%20Ramachandra%20Nagar%2C%20New%20Town%2C%20Anantapur%2C%20Andhra%20Pradesh%20515001&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

          <div className="mt-6 text-center">

            <a
              href="https://maps.app.goo.gl/FiZcL3hvHFZ6ZUVb9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl border border-cyan-400/40 px-6 py-3 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
            >
              Open in Google Maps →
            </a>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}