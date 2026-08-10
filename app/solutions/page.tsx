import Navbar from "@/components/layout/Navbar";
import Solutions from "@/components/home/Solutions";
import Container from "@/components/ui/Container";

export default function SolutionsPage() {
  return (
    <>
      <Navbar />

      <main>
        <Container>
          <Solutions />
        </Container>
      </main>
    </>
  );
}