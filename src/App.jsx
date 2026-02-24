import "./styles/global.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import CareerPaths from "./components/CareerPaths";
import HowItWorks from "./components/HowItWorks";
import Counsellors from "./components/Counsellors";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <CareerPaths />
        <Counsellors />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}