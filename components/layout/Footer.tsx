import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505]">
      <Container className="py-16">

        <div className="grid gap-12 md:grid-cols-4">

          <div>
            <h2 className="text-2xl font-black tracking-[0.3em]">
              RK
            </h2>

            <p className="mt-4 text-gray-400">
              Premium smart home technology engineered for the future.
            </p>
          </div>

          <div>
            <h3 className="mb-4 uppercase text-sm tracking-[0.3em]">
              Company
            </h3>

            <div className="space-y-3 text-gray-400">
              <Link href="/about">About</Link>
              <br />
              <Link href="/projects">Projects</Link>
              <br />
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 uppercase text-sm tracking-[0.3em]">
              Products
            </h3>

            <div className="space-y-3 text-gray-400">
              <p>Smart Lock</p>
              <p>Smart Hub</p>
              <p>Smart Camera</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 uppercase text-sm tracking-[0.3em]">
              Solutions
            </h3>

            <div className="space-y-3 text-gray-400">
              <p>Residential</p>
              <p>Commercial</p>
              <p>Hospitality</p>
            </div>
          </div>

        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-gray-500">
          © 2026 RK HomeTech. All Rights Reserved.
        </div>

      </Container>
    </footer>
  );
}