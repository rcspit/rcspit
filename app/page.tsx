import ImageHeroSection from "./components/HeroSection";
import ContactPage from "./landing-page/ContactUs";
import Navbar from "./landing-page/Navbar";
import Testimonials from "./landing-page/Testimonial";

export default function Home() {
  return (
  <>
    <Navbar />
    <ImageHeroSection />
    <Testimonials />
    <ContactPage />
  </>
  );
}

