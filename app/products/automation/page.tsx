import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";

export default function AutomationPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background text-text">

        <section className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 py-24 lg:flex-row">

          <div className="flex-1">

            <p className="mb-4 uppercase tracking-[0.3em] text-cyan-400">
              Home Automation
            </p>

            <h1 className="font-display text-5xl font-bold md:text-6xl">
              Smart Home Automation
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-text-secondary">
              Connect lighting, security, entertainment and appliances
              into one intelligent ecosystem you control effortlessly.
            </p>

            <div className="mt-10 flex gap-4">
              <a href="/book-consultation?service=Smart%20Home%20Automation">
  <Button>
    Book Installation
  </Button>
</a>

              <Button variant="secondary">
                Download Brochure
              </Button>
            </div>

          </div>

          <div className="glass flex h-[500px] w-full max-w-md items-center justify-center rounded-3xl">
            Product Image
          </div>

        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">

          <h2 className="mb-12 font-display text-4xl font-bold">
            Features
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            <div className="glass rounded-3xl p-8">
              <h3 className="font-bold">Voice Assistant</h3>
              <p className="mt-4 text-text-secondary">
                Works with Alexa and Google Assistant.
              </p>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="font-bold">Scene Control</h3>
              <p className="mt-4 text-text-secondary">
                Automate multiple devices with one tap.
              </p>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="font-bold">Remote Access</h3>
              <p className="mt-4 text-text-secondary">
                Manage your home from anywhere.
              </p>
            </div>

            <div className="glass rounded-3xl p-8">
              <h3 className="font-bold">Energy Saving</h3>
              <p className="mt-4 text-text-secondary">
                Optimize power usage automatically.
              </p>
            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}