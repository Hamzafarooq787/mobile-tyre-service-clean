import type { Metadata } from "next";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import ReviewsSection from "@/components/ReviewsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";

export const metadata: Metadata = {
  title: "Meli’s Mobile Tyre | Mobile Tyre Fitting & Repair in England",
  description: "Mobile tyre fitting, puncture repair and tyre replacement at home, work or the roadside in England. Call 07341 251404. Typical arrival: 35–60 minutes.",
  alternates: { canonical: "https://melismobiletyre.co.uk/" },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <ServicesSection />
      <HowItWorks/>
      <WhyChooseUs/>
      <ReviewsSection/>
      <CtaSection/>
      <Footer/>
    </>
  );
}
