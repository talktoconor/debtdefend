import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Shield } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Post Not Found — DebtDefend" };
  }

  return {
    title: `${post.title} — DebtDefend`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Article */}
      <article className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm text-[#3b82f6] hover:text-[#2563eb] mb-8 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Blog
          </Link>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#1f2937] mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-gray-600 mb-8">{post.description}</p>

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
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>

      {/* CTA */}
      <section className="py-12 px-6 bg-[#1f2937]">
        <div className="max-w-3xl mx-auto text-center">
          <Shield className="size-10 text-[#3b82f6] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to Fight Back?
          </h2>
          <p className="text-gray-300 mb-6">
            Generate a legally-backed debt collector response letter in less than
            5 minutes. Assert your rights under the FDCPA today.
          </p>
          <Link
            href="/defend"
            className="inline-flex items-center justify-center rounded-md bg-[#3b82f6] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2563eb] transition-colors"
          >
            Generate Your Letter — $29
          </Link>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-12 px-6 bg-[#f8fafc] border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-bold text-[#1f2937] mb-6">
            Related Articles
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="block p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <h3 className="text-sm font-semibold text-[#1f2937] mb-2">
                  {related.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2">
                  {related.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
