import type { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "Payment Successful",
  description: `Your payment was successful! Schedule your Keyav class now. ${siteConfig.tagline}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function BookingSuccessPage() {
  return (
    <main>
      <NavBar />
      <div className="pt-16">
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-primary-100 min-h-screen">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <svg
                  className="w-10 h-10 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Payment Successful!
              </h1>
              <p className="text-xl text-gray-700 mb-2">
                {siteConfig.tagline}
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Thank you for enrolling with Keyav! Your payment has been processed successfully. 
                You can now schedule your class using the link below.
              </p>
              <div className="space-y-4">
                <Link
                  href="/booking?success=true"
                  className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  Schedule Your Class
                </Link>
                <div>
                  <Link
                    href="/"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Return to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}

