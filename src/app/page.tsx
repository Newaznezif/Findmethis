import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import FeaturedRequests from "@/components/FeaturedRequests/FeaturedRequests";
import HunterSection from "@/components/HunterSection/HunterSection";
import TrustStats from "@/components/TrustStats/TrustStats";
import Testimonials from "@/components/Testimonials/Testimonials";
import CtaBanner from "@/components/CtaBanner/CtaBanner";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <FeaturedRequests />
      <HunterSection />
      <TrustStats />
      <Testimonials />
      <CtaBanner />
      <Footer />
    </main>
  );
}
