import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import FreeClassBanner from "@/components/FreeClassBanner";
import AboutSection from "@/components/AboutSection";
import ClassesSection from "@/components/ClassesSection";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "Home",
  description: `${siteConfig.tagline} Join Keyav's group English classes and start your journey to confident English speaking.`,
  openGraph: {
    title: `${siteConfig.name} - ${siteConfig.tagline}`,
    description: `${siteConfig.tagline} Join Keyav's group English classes and start your journey to confident English speaking.`,
  },
};

export default function Home() {
  return (
    <main>
      <NavBar />
      <Hero />
      <FreeClassBanner />
      <AboutSection />
      <ClassesSection />
      <Testimonials />
      <Footer />
    </main>
  );
}
