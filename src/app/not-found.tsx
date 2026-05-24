import Link from "next/link";
import { Shield, Search, FileText, Scale, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <Shield className="mx-auto h-16 w-16 text-primary/50" />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The page you are looking for does not exist or has been moved. But we
          can still help you fight back against debt collectors.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
        <Link
          href="/defend"
          className="group flex flex-col rounded-lg border border-border p-6 transition-colors hover:border-primary hover:bg-primary/5"
        >
          <FileText className="h-8 w-8 text-primary" />
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            Generate a Letter
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Create a legally-backed response letter to stop collectors in their
            tracks.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Get started <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link
          href="/rights"
          className="group flex flex-col rounded-lg border border-border p-6 transition-colors hover:border-primary hover:bg-primary/5"
        >
          <Scale className="h-8 w-8 text-primary" />
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            Know Your Rights
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Learn what debt collectors can and cannot do under federal law.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Learn more <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link
          href="/tools/violation-checker"
          className="group flex flex-col rounded-lg border border-border p-6 transition-colors hover:border-primary hover:bg-primary/5"
        >
          <Search className="h-8 w-8 text-primary" />
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            Violation Checker
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Check if a collector has violated the FDCPA with our free tool.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Check now <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link
          href="/blog"
          className="group flex flex-col rounded-lg border border-border p-6 transition-colors hover:border-primary hover:bg-primary/5"
        >
          <FileText className="h-8 w-8 text-primary" />
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            Resource Library
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Browse guides, articles, and tips for dealing with debt collectors.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Browse articles <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>

      <div className="mt-12">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
