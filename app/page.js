import About from "./components/About";
import BookingBar from "./components/BookingBar";
import Contact from "./components/Contact";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Testimonial from "./components/Testimonial";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Cta />
      <Testimonial />
      <Contact />
      <Footer />
      <BookingBar />
    </>
  );
}
