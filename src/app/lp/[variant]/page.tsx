import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Shield, CheckCircle } from "lucide-react";
import { landingPages } from "@/data/landing-pages";

export async function generateStaticParams() {
  return landingPages.map((page) => ({
    variant: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ variant: string }>;
}): Promise<Metadata> {
  const { variant } = await params;
  const page = landingPages.find((p) => p.slug === variant);

  if (!page) {
    return { title: "Not Found — DebtDefend" };
  }

  return {
    title: page.title,
    description: page.metaDescription,
    openGraph: {
      title: page.headline,
      description: page.metaDescription,
      type: "website",
    },
  };
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  const page = landingPages.find((p) => p.slug === variant);

  if (!page) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 px-6 bg-gradient-to-b from-[#f0f7ff] to-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Shield className="size-8 text-[#3b82f6]" />
            <span className="text-lg font-bold text-[#1f2937]">DebtDefend</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-[#1f2937] leading-tight mb-4">
            {page.headline}
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            {page.subheadline}
          </p>

          <Link
            href={page.ctaLink}
            className="inline-flex items-center justify-center rounded-md bg-[#3b82f6] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-[#2563eb] transition-colors"
          >
            {page.ctaText}
          </Link>

          <p className="mt-4 text-sm text-gray-500">
            Takes less than 5 minutes. No account required.
          </p>
        </div>
      </section>

      {/* Bullet Points */}
      <section className="py-12 sm:py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-bold text-[#1f2937] mb-8 text-center">
            What You Need to Know
          </h2>
          <ul className="space-y-5">
            {page.bulletPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="size-6 text-[#22c55e] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-lg">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-10 px-6 bg-[#f8fafc] border-y border-gray-100">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <p className="text-2xl font-bold text-[#1f2937]">50,000+</p>
              <p className="text-sm text-gray-600">Letters Generated</p>
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-[#1f2937]">FDCPA-Backed</p>
              <p className="text-sm text-gray-600">Federal Law Protections</p>
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-[#1f2937]">5 Minutes</p>
              <p className="text-sm text-gray-600">Average Completion Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Second CTA */}
      <section className="py-16 px-6 bg-[#1f2937]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ready to Exercise Your Rights?
          </h2>
          <p className="text-gray-300 mb-8">
            Generate a professionally-worded, legally-backed letter that forces
            debt collectors to follow the law.
          </p>
          <Link
            href={page.ctaLink}
            className="inline-flex items-center justify-center rounded-md bg-[#3b82f6] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-[#2563eb] transition-colors"
          >
            {page.ctaText}
          </Link>
        </div>
      </section>

      {/* Legal Disclaimer */}
      <section className="py-8 px-6 bg-gray-50 border-t border-gray-200">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs text-gray-500 text-center">
            <strong>Disclaimer:</strong> DebtDefend is not a law firm and does
            not provide legal advice. The letters generated are informational
            tools to help you exercise your rights under the Fair Debt Collection
            Practices Act. If you need legal advice, consult a licensed attorney
            in your jurisdiction.
          </p>
        </div>
      </section>
    </div>
  );
}
