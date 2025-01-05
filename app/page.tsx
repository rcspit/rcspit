import ImageHeroSection from "./landing-page/HeroSection";
import ContactPage from "./landing-page/ContactUs";
import About from "./landing-page/About";
import Navbar from "./landing-page/Navbar";
import Testimonials from "./landing-page/Testimonial";
import Counter from "./landing-page/Counter";
import ImpactSection from "./landing-page/ImpactSection";
import Footer from "./landing-page/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <ImageHeroSection />
      {/* <About />
      <ImpactSection />
      <Counter />
      <Testimonials />
      <ContactPage />
      <Footer /> */}
    </>
  );
}
