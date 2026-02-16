import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkinQuiz from "@/components/SkinQuiz";
import Treatments from "@/components/Treatments";
import BeforeAfter from "@/components/BeforeAfter";
import Packages from "@/components/Packages";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Chatbot from "@/components/Chatbot";
import WhatsApp from "@/components/WhatsApp";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SkinQuiz />
      <Treatments />
      <BeforeAfter />
      <Packages />
      <Team />
      <Testimonials />
      <Booking />
      <Chatbot />
      <WhatsApp />
      <Footer />
    </main>
  );
}
