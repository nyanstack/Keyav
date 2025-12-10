import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about Keyav - ${siteConfig.tagline} Discover our mission, values, and commitment to helping you speak English with confidence.`,
  openGraph: {
    title: `About Keyav - ${siteConfig.tagline}`,
    description: `Learn about Keyav - ${siteConfig.tagline} Discover our mission, values, and commitment to helping you speak English with confidence.`,
  },
};

export default function AboutPage() {
  return (
    <main>
      <NavBar />
      <div className="pt-16">
        <AboutSection />
      </div>
      <Footer />
    </main>
  );
}
