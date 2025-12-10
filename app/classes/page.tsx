import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import ClassesSection from "@/components/ClassesSection";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "Classes",
  description: `Explore Keyav's English group classes - ${siteConfig.tagline} Choose from Beginner, Intermediate, and Advanced levels.`,
  openGraph: {
    title: `English Classes at Keyav - ${siteConfig.tagline}`,
    description: `Explore Keyav's English group classes - ${siteConfig.tagline} Choose from Beginner, Intermediate, and Advanced levels.`,
  },
};

export default function ClassesPage() {
  return (
    <main>
      <NavBar />
      <div className="pt-16">
        <ClassesSection />
      </div>
      <Footer />
    </main>
  );
}
