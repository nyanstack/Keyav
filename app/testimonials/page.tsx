import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "Testimonials",
  description: `Read what Keyav students say about their English learning journey. ${siteConfig.tagline}`,
  openGraph: {
    title: `Student Testimonials - Keyav`,
    description: `Read what Keyav students say about their English learning journey. ${siteConfig.tagline}`,
  },
};

export default function TestimonialsPage() {
  return (
    <main>
      <NavBar />
      <div className="pt-16">
        <Testimonials />
      </div>
      <Footer />
    </main>
  );
}
