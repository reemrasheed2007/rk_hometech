import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Products from "@/components/home/Products";

export default function ProductsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-black text-white">
        <Products />
      </main>

      <Footer />
    </>
  );
}