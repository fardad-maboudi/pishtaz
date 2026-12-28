import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BrandsMarquee from "@/components/BrandsMarquee";
import Categories from "@/components/Categories";
import ProductsShowcase from "@/components/ProductsShowcase";
import Academy from "@/components/Academy";
import AfterSales from "@/components/AfterSales";
import Consultation from "@/components/Consultation";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BrandsMarquee />
        <Categories />
        <ProductsShowcase />
        <Academy />
        <AfterSales />
        <Consultation />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
