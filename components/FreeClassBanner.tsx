import Link from "next/link";
import { siteConfig } from "@/config";

export default function FreeClassBanner() {
  return (
    <section className="bg-primary-600 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Try Your First Class Free!
            </h2>
            <p className="text-primary-100 text-lg">
              Experience our teaching style and see why students love Keyav
            </p>
          </div>
          <Link
            href="/booking"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            {siteConfig.primaryCTA}
          </Link>
        </div>
      </div>
    </section>
  );
}

