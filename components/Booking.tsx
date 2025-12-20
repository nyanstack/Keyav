"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config";
import Script from "next/script";

type BookingState = "selection" | "calendly" | "success" | "canceled";

export default function Booking() {
  const searchParams = useSearchParams();
  const [bookingState, setBookingState] = useState<BookingState>("selection");
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const success = searchParams.get("success");
    const canceled = searchParams.get("canceled");
    const classId = searchParams.get("class_id");

    if (success && classId) {
      setSelectedClass(parseInt(classId));
      setBookingState("calendly");
    } else if (canceled) {
      setBookingState("canceled");
    }
  }, [searchParams]);

  const handleStripeCheckout = async (offering: typeof siteConfig.classesSection.offerings[number]) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          priceId: offering.stripePriceId,
          classId: offering.id,
          className: offering.title,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create checkout session");
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: any) {
      setError(err.message || "An error occurred. Please try again.");
      setIsLoading(false);
    }
  };

  const handleFreeClass = () => {
    setSelectedClass(null);
    setBookingState("calendly");
  };

  const renderCalendlyWidget = () => {
    // Calendly URL can be set via NEXT_PUBLIC_CALENDLY_URL env var at build time
    const calendlyUrl = siteConfig.freeClassBanner.calendlyUrl;
    const url = selectedClass
      ? `${calendlyUrl}?name=${encodeURIComponent(siteConfig.classesSection.offerings.find(o => o.id === selectedClass)?.title || "")}`
      : calendlyUrl;

    return (
      <div className="w-full">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            {selectedClass ? "Schedule Your Class" : "Book Your Free Group Class"}
          </h2>
          <p className="text-lg text-gray-600">
            {selectedClass
              ? "Select a time that works for you"
              : "Choose a time for your free trial class"}
          </p>
        </div>
        <div
          className="calendly-inline-widget"
          data-url={url}
          style={{ minWidth: "320px", height: "700px" }}
        />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </div>
    );
  };

  if (bookingState === "calendly") {
    return (
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-primary-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
            {renderCalendlyWidget()}
          </div>
        </div>
      </section>
    );
  }

  if (bookingState === "success") {
    return (
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-primary-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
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
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Payment Successful!
              </h2>
              <p className="text-gray-600 mb-6">
                Your payment has been processed. Please schedule your class below.
              </p>
              <button
                onClick={() => setBookingState("calendly")}
                className="bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Schedule Your Class
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (bookingState === "canceled") {
    return (
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-primary-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100 mb-4">
                <svg
                  className="w-8 h-8 text-yellow-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Payment Canceled
              </h2>
              <p className="text-gray-600 mb-6">
                Your payment was canceled. No charges were made. You can try again or book a free class instead.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setBookingState("selection")}
                  className="bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  Try Again
                </button>
                <button
                  onClick={handleFreeClass}
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-50 transition-colors border-2 border-primary-600"
                >
                  Book Free Class
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Book Your Class with Keyav
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-2">
            {siteConfig.tagline}
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choose from our paid group classes or start with a free trial class
          </p>
        </div>

        {/* Free Class Option */}
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <div className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-3 py-1 rounded-full mb-3">
                FREE
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                {siteConfig.freeClassBanner.title}
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                {siteConfig.freeClassBanner.description}
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  No credit card required
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Experience our teaching style
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Meet your instructor
                </li>
              </ul>
            </div>
            <button
              onClick={handleFreeClass}
              className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl whitespace-nowrap w-full md:w-auto"
            >
              {siteConfig.primaryCTA}
            </button>
          </div>
        </div>

        {/* Paid Classes */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
            Paid Group Classes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.classesSection.offerings.map((offering) => (
              <div
                key={offering.id}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {offering.title}
                </h3>
                <p className="text-gray-600 mb-4">{offering.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <svg
                      className="w-5 h-5 mr-2 text-primary-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {offering.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <svg
                      className="w-5 h-5 mr-2 text-primary-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    {offering.schedule}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t mb-4">
                  <span className="text-2xl font-bold text-primary-600">
                    {offering.priceDisplay}
                  </span>
                </div>
                {error && selectedClass === offering.id && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}
                <button
                  onClick={() => handleStripeCheckout(offering)}
                  disabled={isLoading}
                  className="w-full bg-primary-600 text-white px-4 py-3 rounded-md text-sm font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Processing..." : "Enroll Now"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
