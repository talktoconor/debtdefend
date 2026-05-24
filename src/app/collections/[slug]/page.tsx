import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Shield, ArrowRight } from "lucide-react";
import { programmaticPages } from "@/data/programmatic-pages";

export async function generateStaticParams() {
  return programmaticPages.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = programmaticPages.find((p) => p.slug === slug);

  if (!page) {
    return { title: "Not Found — DebtDefend" };
  }

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      type: "article",
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = programmaticPages.find((p) => p.slug === slug);

  if (!page) {
    notFound();
  }

  // Get related pages from same category, excluding current
  const relatedPages = programmaticPages
    .filter((p) => p.category === page.category && p.slug !== page.slug)
    .slice(0, 5);

  // Get pages from other categories for broader discovery
  const otherPages = programmaticPages
    .filter((p) => p.category !== page.category)
    .slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <article className="lg:col-span-2">
            <nav className="mb-6">
              <Link
                href="/collections"
                className="text-sm text-[#3b82f6] hover:text-[#2563eb] transition-colors"
              >
                Collections Guide
              </Link>
              <span className="mx-2 text-gray-400">/</span>
              <span className="text-sm text-gray-500 capitalize">
                {page.category === "debt-type"
                  ? "Debt Types"
                  : page.category === "state-sol"
                    ? "State Laws"
                    : "Collectors"}
              </span>
            </nav>

            <div
              className="prose prose-gray max-w-none
                prose-headings:text-[#1f2937] prose-headings:font-semibold
                prose-h1:text-3xl prose-h1:sm:text-4xl prose-h1:mb-6
                prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                prose-li:text-gray-700 prose-li:leading-relaxed
                prose-strong:text-[#1f2937]
                prose-a:text-[#3b82f6] prose-a:font-medium prose-a:no-underline hover:prose-a:underline
                prose-ul:my-4 prose-ul:space-y-1"
              dangerouslySetInnerHTML={{ __html: page.content }}
            />

            {/* CTA Section */}
            <section className="mt-12 p-8 bg-gradient-to-r from-[#1f2937] to-[#374151] rounded-lg">
              <div className="flex items-start gap-4">
                <Shield className="size-8 text-[#3b82f6] flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">
                    Ready to Defend Your Rights?
                  </h2>
                  <p className="text-gray-300 mb-4">
                    Generate a professionally-worded letter backed by federal law
                    in less than 5 minutes. No lawyer needed.
                  </p>
                  <Link
                    href="/defend"
                    className="inline-flex items-center gap-2 rounded-md bg-[#3b82f6] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2563eb] transition-colors"
                  >
                    Generate Your Letter
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </section>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            {/* Related Pages */}
            <div className="sticky top-24">
              <div className="bg-[#f8fafc] border border-gray-200 rounded-lg p-6 mb-6">
                <h3 className="text-sm font-bold text-[#1f2937] uppercase tracking-wider mb-4">
                  Related Guides
                </h3>
                <ul className="space-y-3">
                  {relatedPages.map((related) => (
                    <li key={related.slug}>
                      <Link
                        href={`/collections/${related.slug}`}
                        className="block text-sm text-gray-600 hover:text-[#3b82f6] transition-colors leading-snug"
                      >
                        {related.title.replace(" | DebtDefend", "")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Other Categories */}
              <div className="bg-[#f8fafc] border border-gray-200 rounded-lg p-6 mb-6">
                <h3 className="text-sm font-bold text-[#1f2937] uppercase tracking-wider mb-4">
                  More Resources
                </h3>
                <ul className="space-y-3">
                  {otherPages.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/collections/${other.slug}`}
                        className="block text-sm text-gray-600 hover:text-[#3b82f6] transition-colors leading-snug"
                      >
                        {other.title.replace(" | DebtDefend", "")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick CTA */}
              <div className="bg-[#3b82f6] rounded-lg p-6 text-white">
                <h3 className="font-bold mb-2">Free Violation Check</h3>
                <p className="text-sm text-blue-100 mb-4">
                  Has a collector violated your rights? Check in 2 minutes.
                </p>
                <Link
                  href="/tools/violation-checker"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-blue-100 transition-colors"
                >
                  Check Now
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Legal Disclaimer */}
      <section className="py-6 px-6 bg-gray-50 border-t border-gray-200 mt-auto">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs text-gray-500">
            <strong>Disclaimer:</strong> This information is for general
            educational purposes only and does not constitute legal advice.
            DebtDefend is not a law firm. The information on this page may not
            reflect the most current legal developments. If you need legal advice,
            please consult a licensed attorney in your jurisdiction.
          </p>
        </div>
      </section>
    </div>
  );
}
