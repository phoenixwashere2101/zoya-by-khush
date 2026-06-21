import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import Collections from "@/components/Collections";
import FeaturedProducts from "@/components/FeaturedProducts";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Instagram from "@/components/Instagram";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />
      <HeroSlider />
      <Collections />
      <FeaturedProducts />
      <About />
      <Testimonials />
      <Instagram />
      <Footer />
    </main>
  );
}