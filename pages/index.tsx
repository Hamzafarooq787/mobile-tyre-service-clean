import Head from "next/head";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import ReviewsSection from "@/components/ReviewsSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";

// The homepage uses native links and a disclosure menu; no React hydration is needed.
export const config = { runtime: "nodejs", unstable_runtimeJS: false };

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Meli’s Mobile Tyre | Mobile Tyre Fitting &amp; Repair in England</title>
        <meta name="description" content="Mobile tyre fitting, puncture repair and tyre replacement at home, work or the roadside in England. Call 07341 251404. Typical arrival: 35–60 minutes." />
        <link rel="canonical" href="https://melismobiletyre.co.uk/" />
        <meta property="og:title" content="Meli’s Mobile Tyre | Mobile Tyre Fitting in England" />
        <meta property="og:description" content="Mobile tyre fitting and repair at your home, workplace or roadside location in England." />
        <meta property="og:image" content="https://melismobiletyre.co.uk/opengraph-image.png" />
        <meta property="og:url" content="https://melismobiletyre.co.uk/" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/icon.png" />
      </Head>
      <Header />
      <main>
      <Hero />
      <ServicesSection />
      <HowItWorks/>
      <WhyChooseUs/>
      <ReviewsSection/>
      <CtaSection/>
      </main>
      <Footer/>
    </>
  );
}
