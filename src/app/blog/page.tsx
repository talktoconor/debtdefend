import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";

export const metadata: Metadata = {
  title: "Debt Collection Rights & Resources — DebtDefend Blog",
  description:
    "Learn your rights when dealing with debt collectors. Guides on the FDCPA, debt validation, cease communication, statute of limitations, and more.",
  openGraph: {
    title: "Debt Collection Rights & Resources — DebtDefend Blog",
    description:
      "Free guides on fighting debt collectors, exercising your FDCPA rights, and protecting your credit score.",
  },
};

export default function BlogIndexPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#1f2937] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <BookOpen className="size-12 text-[#3b82f6] mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">
            Debt Collection Rights &amp; Resources
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Free guides to help you understand your rights, fight back against
            debt collectors, and protect your financial future.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-6 flex flex-col h-full">
                  <h2 className="text-lg font-semibold text-[#1f2937] mb-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#3b82f6] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1">
                    {post.description}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#3b82f6] mt-4 hover:text-[#2563eb] transition-colors"
                  >
                    Read more
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 px-6 bg-[#f8fafc] border-t border-gray-200">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-[#1f2937] mb-4">
            Ready to Exercise Your Rights?
          </h2>
          <p className="text-gray-600 mb-6">
            Generate a legally-backed response letter in minutes. No lawyer
            needed.
          </p>
          <Link
            href="/defend"
            className="inline-flex items-center justify-center rounded-md bg-[#3b82f6] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2563eb] transition-colors"
          >
            Generate Your Letter
          </Link>
        </div>
      </section>
    </div>
  );
}
