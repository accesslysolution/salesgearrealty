
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Categories from "@/components/Categories";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import FeaturedProperties from "@/components/FeaturedProperties";
import Facilities from "@/components/Facilities";
import Neighborhoods from "@/components/Neighborhoods";
import Rera from "@/components/Rera";
import Testimonials from "@/components/Testimonials";
import Press from "@/components/Press";
import Contact from "@/components/Contact";


export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Categories />
      <Stats />
      <About />
      <Services />
      <FeaturedProperties />
      <Facilities />
      <Neighborhoods />
      <Rera />
      <Testimonials />
      <Press />
      <Contact />
    </main>
  );
}
