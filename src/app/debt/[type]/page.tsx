import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Shield, BookOpen } from "lucide-react";
import { debtTypes } from "@/data/debt-types";
import { blogPosts } from "@/data/blog-posts";

export async function generateStaticParams() {
  return debtTypes.map((dt) => ({
    type: dt.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  const debtType = debtTypes.find((dt) => dt.slug === type);

  if (!debtType) {
    return { title: "Not Found — DebtDefend" };
  }

  return {
    title: `${debtType.title} — DebtDefend`,
    description: debtType.description,
    openGraph: {
      title: debtType.title,
      description: debtType.description,
      type: "article",
    },
  };
}

export default async function DebtTypePage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const debtType = debtTypes.find((dt) => dt.slug === type);

  if (!debtType) {
    notFound();
  }

  const otherTypes = debtTypes.filter((dt) => dt.slug !== debtType.slug);
  const relatedPosts = blogPosts.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="max-w-7xl mx-auto w-full py-12 px-6">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm text-[#3b82f6] hover:text-[#2563eb] mb-8 transition-colors"
            >
              <ArrowLeft className="size-4" />
              Back to Resources
            </Link>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#1f2937] mb-4">
              {debtType.title}
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              {debtType.description}
            </p>

            <div
              className="prose prose-gray max-w-none
                prose-headings:text-[#1f2937] prose-headings:font-semibold
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                prose-li:text-gray-700 prose-li:leading-relaxed
                prose-strong:text-[#1f2937]
                prose-a:text-[#3b82f6] prose-a:font-medium prose-a:no-underline hover:prose-a:underline
                prose-ul:my-4 prose-ul:space-y-1"
              dangerouslySetInnerHTML={{ __html: debtType.content }}
            />
          </div>

          {/* Sidebar */}
          <aside className="mt-12 lg:mt-0">
            {/* CTA Card */}
            <div className="bg-[#1f2937] text-white rounded-lg p-6 mb-8">
              <Shield className="size-8 text-[#3b82f6] mb-3" />
              <h3 className="text-lg font-bold mb-2">
                Fight Back Today
              </h3>
              <p className="text-sm text-gray-300 mb-4">
                Generate a debt validation letter customized to your situation.
                Force the collector to prove their case or stop collecting.
              </p>
              <Link
                href="/defend"
                className="inline-flex items-center justify-center w-full rounded-md bg-[#3b82f6] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#2563eb] transition-colors"
              >
                Generate Your Letter — $29
              </Link>
            </div>

            {/* Related Resources */}
            <div className="border border-gray-200 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="size-5 text-[#3b82f6]" />
                <h3 className="font-semibold text-[#1f2937]">
                  Related Articles
                </h3>
              </div>
              <ul className="space-y-3">
                {relatedPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm text-gray-600 hover:text-[#3b82f6] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other Debt Types */}
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-[#1f2937] mb-4">
                Other Debt Types
              </h3>
              <ul className="space-y-3">
                {otherTypes.map((dt) => (
                  <li key={dt.slug}>
                    <Link
                      href={`/debt/${dt.slug}`}
                      className="text-sm text-gray-600 hover:text-[#3b82f6] transition-colors"
                    >
                      {dt.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom CTA */}
      <section className="py-12 px-6 bg-[#1f2937] mt-auto">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Do Not Let Collectors Push You Around
          </h2>
          <p className="text-gray-300 mb-6">
            You have rights under federal law. Exercise them today with a
            professionally formatted response letter.
          </p>
          <Link
            href="/defend"
            className="inline-flex items-center justify-center rounded-md bg-[#3b82f6] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2563eb] transition-colors"
          >
            Get Started — Generate Your Letter
          </Link>
        </div>
      </section>
    </div>
  );
}
