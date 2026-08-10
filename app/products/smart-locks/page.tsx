import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";

export default function SmartLocksPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background text-text">

        {/* Hero */}
        <section className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 py-24 lg:flex-row">

          {/* Left */}
          <div className="flex-1">

            <p className="mb-4 uppercase tracking-[0.3em] text-cyan-400">
              Smart Security
            </p>

            <h1 className="font-display text-5xl font-bold md:text-6xl">
              Smart Locks
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-text-secondary">
              Unlock your home using fingerprints, mobile app,
              RFID cards or PIN codes.
              Stay connected with real-time notifications and
              complete remote control.
            </p>

            <div className="mt-10 flex gap-4">
              <a href="/book-consultation?service=Smart%20Locks">
  <Button>
    Book Consultation
  </Button>
</a>

              <Button variant="secondary">
                Download Brochure
              </Button>
            </div>

          </div>

          {/* Right */}
          <div className="glass flex h-[500px] w-full max-w-md items-center justify-center rounded-3xl">

            <span className="text-text-secondary">
              Product Image
            </span>

          </div>

        </section>

        {/* Features */}

        <section className="mx-auto max-w-7xl px-6 py-20">

          <h2 className="mb-12 font-display text-4xl font-bold">
            Features
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            <div className="glass rounded-3xl p-8">
              <h3 className="font-bold">
                Fingerprint Access
              </h3>

              <p className="mt-4 text-text-secondary">
                Unlock instantly with biometric authentication.
              </p>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="font-bold">
                Mobile App
              </h3>

              <p className="mt-4 text-text-secondary">
                Lock and unlock your door from anywhere.
              </p>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="font-bold">
                Visitor Logs
              </h3>

              <p className="mt-4 text-text-secondary">
                Monitor every entry in real time.
              </p>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="font-bold">
                Remote Sharing
              </h3>

              <p className="mt-4 text-text-secondary">
                Give temporary digital keys to guests.
              </p>
            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}