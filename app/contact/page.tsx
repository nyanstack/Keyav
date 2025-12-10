import type { Metadata } from "next";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Keyav - ${siteConfig.tagline} Get in touch with us. We're here to help you on your English learning journey.`,
  openGraph: {
    title: `Contact Keyav - ${siteConfig.tagline}`,
    description: `Contact Keyav - ${siteConfig.tagline} Get in touch with us. We're here to help you on your English learning journey.`,
  },
};

export default function ContactPage() {
  return (
    <main>
      <NavBar />
      <div className="pt-16">
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-primary-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Contact Keyav
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 mb-2">
                {siteConfig.tagline}
              </p>
              <p className="text-lg text-gray-600">
                Get in touch with us. We're here to help you on your English learning journey.
              </p>
            </div>

            {/* Contact Form */}
            <div className="mb-12">
              <ContactForm />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-primary-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="bg-primary-600 p-3 rounded-full mr-4">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-primary-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="bg-primary-600 p-3 rounded-full mr-4">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-primary-50 p-6 rounded-lg md:col-span-2">
                <div className="flex items-start mb-4">
                  <div className="bg-primary-600 p-3 rounded-full mr-4">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Address</h3>
                    <p className="text-gray-600">{siteConfig.contact.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg text-center">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Ready to Start Learning?
              </h2>
              <p className="text-gray-600 mb-6">
                Book your free group class today and experience the Keyav difference.
              </p>
              <Link
                href="/booking"
                className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Book a Free Class
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
