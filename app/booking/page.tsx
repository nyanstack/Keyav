import type { Metadata } from "next";
import { Suspense } from "react";
import NavBar from "@/components/NavBar";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "Booking",
  description: `Book your English class with Keyav - ${siteConfig.tagline} Choose from free trial classes or paid group classes.`,
  openGraph: {
    title: `Book Your Class - Keyav`,
    description: `Book your English class with Keyav - ${siteConfig.tagline} Choose from free trial classes or paid group classes.`,
  },
};

function BookingContent() {
  return <Booking />;
}

export default function BookingPage() {
  return (
    <main>
      <NavBar />
      <div className="pt-16">
        <Suspense fallback={<div className="py-16 text-center">Loading...</div>}>
          <BookingContent />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
