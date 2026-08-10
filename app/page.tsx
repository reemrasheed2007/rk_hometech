import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Products from "@/components/home/Products";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Products />
    </>
  );
}