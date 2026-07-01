import SiteNav from "@/components/marketing/SiteNav";
import Hero from "@/components/marketing/Hero";
import Features from "@/components/marketing/Features";
import Showcase from "@/components/marketing/Showcase";
import Intelligence from "@/components/marketing/Intelligence";
import Pricing from "@/components/marketing/Pricing";
import CTA from "@/components/marketing/CTA";
import Footer from "@/components/marketing/Footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Intelligence />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
