import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Shield } from "lucide-react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DebtDefend - Know Your Rights. Stop the Calls.",
  description:
    "Generate legally-backed debt collector response letters using AI. Exercise your FDCPA rights with professional debt validation, cease communication, and violation complaint letters.",
  keywords: [
    "debt collector",
    "FDCPA",
    "debt validation letter",
    "cease communication",
    "debt collection rights",
    "stop debt collectors",
  ],
  openGraph: {
    title: "DebtDefend - Know Your Rights. Stop the Calls.",
    description:
      "Generate legally-backed debt collector response letters using AI. Exercise your FDCPA rights with professional letters.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          defer
          data-domain="debtdefend.com"
          src="https://plausible.io/js/script.js"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-secondary">DebtDefend</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Home
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/defend"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Defend
          </Link>
          <Link
            href="/rights"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Rights
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Blog
          </Link>
        </nav>

        <Link
          href="/defend"
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
        >
          Fight Back
        </Link>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">DebtDefend</span>
            </div>
            <p className="text-sm text-secondary-foreground/70">
              Know Your Rights. Stop the Calls.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Product
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/defend"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Generate Letter
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Free Tools
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Resources
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/rights"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Your Rights
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/collectors"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Collector Database
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">
              Legal
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-sm text-secondary-foreground/70 hover:text-secondary-foreground transition-colors"
                >
                  Legal Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-secondary-foreground/10 pt-8">
          <div className="space-y-4 text-xs text-secondary-foreground/60">
            <p>
              <strong>Legal Disclaimer:</strong> DebtDefend is not a law firm
              and does not provide legal advice. The letters and documents
              generated by this service are informational tools designed to help
              consumers exercise their rights under the Fair Debt Collection
              Practices Act (FDCPA) and related laws. This service does not
              create an attorney-client relationship. If you need legal advice,
              please consult with a licensed attorney in your jurisdiction.
            </p>
            <p>
              The information provided on this website is for general
              informational purposes only. While we strive to keep the
              information accurate and up to date, we make no representations or
              warranties of any kind about the completeness, accuracy,
              reliability, or suitability of the information, letters, or related
              materials generated by this service.
            </p>
            <p className="mt-4">
              &copy; {new Date().getFullYear()} DebtDefend. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
