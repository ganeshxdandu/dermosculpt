import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Concerns from "@/components/Concerns";
import Treatments from "@/components/Treatments";
import Doctor from "@/components/Doctor";
import ClinicSpace from "@/components/ClinicSpace";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <About />
      <Concerns />
      <Treatments />
      <Doctor />
      <ClinicSpace />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
