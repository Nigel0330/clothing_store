import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import ProductGrid from "../components/sections/ProductGrid";
import Categories from "../components/sections/Categories";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#FAF8F6" }}>
        <Hero />
        <ProductGrid />
        <Categories />
      </main>
      <Footer />
    </>
  );
}
