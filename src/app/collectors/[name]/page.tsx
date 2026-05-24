import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Shield,
  FileText,
  PhoneOff,
  AlertTriangle,
  MapPin,
  Phone,
  Globe,
  Building2,
  Users,
  ArrowRight,
} from "lucide-react";
import { collectors } from "@/data/collectors";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return collectors.map((collector) => ({
    name: collector.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const collector = collectors.find((c) => c.slug === name);

  if (!collector) {
    return { title: "Collector Not Found | DebtDefend" };
  }

  return {
    title: `How to Respond to ${collector.name} | DebtDefend`,
    description: `Learn how to respond to ${collector.name} debt collection attempts. Know your FDCPA rights, file disputes, and stop harassment.`,
    openGraph: {
      title: `How to Respond to ${collector.name} | DebtDefend`,
      description: `Learn how to respond to ${collector.name} debt collection attempts. Know your FDCPA rights, file disputes, and stop harassment.`,
      type: "article",
    },
  };
}

export default async function CollectorPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const collector = collectors.find((c) => c.slug === name);

  if (!collector) {
    notFound();
  }

  const relatedCollectors = collectors
    .filter((c) => c.slug !== collector.slug)
    .slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-[#1f2937] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/collectors"
              className="hover:text-white transition-colors"
            >
              Collectors
            </Link>
            <span>/</span>
            <span className="text-gray-300">{collector.name}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            {collector.name} — How to Respond
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl">
            Know your rights and take action against unwanted debt collection
            attempts from {collector.name}.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto w-full py-12 px-6">
        {/* Who They Are */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="size-5 text-[#3b82f6]" />
            <h2 className="text-2xl font-bold text-gray-900">Who They Are</h2>
          </div>
          <p className="text-gray-700 text-lg leading-relaxed">
            {collector.description}
          </p>
          {collector.website && (
            <p className="mt-3 text-sm text-gray-500">
              <Globe className="size-4 inline mr-1" />
              Website:{" "}
              <span className="text-gray-700">{collector.website}</span>
            </p>
          )}
        </section>

        {/* Who They Collect For */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Users className="size-5 text-[#3b82f6]" />
            <h2 className="text-2xl font-bold text-gray-900">
              Who They Collect For
            </h2>
          </div>
          <p className="text-gray-600 mb-4">
            {collector.name} is known to collect debts on behalf of:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {collector.collectsFor.map((creditor) => (
              <li
                key={creditor}
                className="flex items-center gap-2 text-gray-700"
              >
                <span className="size-1.5 rounded-full bg-[#3b82f6]" />
                {creditor}
              </li>
            ))}
          </ul>
        </section>

        {/* Common Complaints */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="size-5 text-amber-500" />
            <h2 className="text-2xl font-bold text-gray-900">
              Common Complaints
            </h2>
          </div>
          <p className="text-gray-600 mb-4">
            Consumers have reported the following issues with {collector.name}:
          </p>
          <div className="flex flex-wrap gap-2">
            {collector.commonComplaints.map((complaint) => (
              <Badge
                key={complaint}
                variant="secondary"
                className="text-sm py-1.5 px-3 bg-red-50 text-red-800 border border-red-200"
              >
                {complaint}
              </Badge>
            ))}
          </div>
        </section>

        {/* How to Respond */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="size-5 text-[#3b82f6]" />
            <h2 className="text-2xl font-bold text-gray-900">
              How to Respond
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            Under the Fair Debt Collection Practices Act (FDCPA), you have
            powerful rights when contacted by {collector.name}. Here are your
            three main options:
          </p>

          <div className="grid gap-4">
            {/* Option 1: Validate */}
            <Card className="border-l-4 border-l-[#3b82f6]">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="size-5 text-[#3b82f6]" />
                  Option 1: Demand Debt Validation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Within 30 days of first contact, you have the right to demand
                  they prove the debt is yours and that they have the legal right
                  to collect it. They must provide the original creditor name,
                  the exact amount owed, and documentation proving the chain of
                  ownership. Until they validate, they must cease all collection
                  activity.
                </p>
              </CardContent>
            </Card>

            {/* Option 2: Cease Communication */}
            <Card className="border-l-4 border-l-amber-500">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <PhoneOff className="size-5 text-amber-500" />
                  Option 2: Cease Communication
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  You can send a written cease communication letter demanding
                  that {collector.name} stop all contact with you. Once received,
                  they can only contact you to confirm they will stop or to
                  notify you of specific legal action. This does not eliminate
                  the debt, but it stops the calls and letters.
                </p>
              </CardContent>
            </Card>

            {/* Option 3: Report Violations */}
            <Card className="border-l-4 border-l-red-500">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertTriangle className="size-5 text-red-500" />
                  Option 3: Report FDCPA Violations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  If {collector.name} has violated your rights under the FDCPA —
                  such as calling before 8am or after 9pm, using abusive
                  language, misrepresenting the debt, or contacting third parties
                  — you can file a complaint with the CFPB and your state
                  attorney general. You may also be entitled to statutory damages
                  of up to $1,000 per violation.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Dispute Address */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="size-5 text-[#3b82f6]" />
            <h2 className="text-2xl font-bold text-gray-900">
              Dispute Address
            </h2>
          </div>
          <Card className="bg-gray-50">
            <CardContent className="pt-6">
              <p className="text-gray-600 mb-2">
                Send your validation or cease communication letters via
                certified mail (return receipt requested) to:
              </p>
              <div className="bg-white rounded-md border border-gray-200 p-4 mt-3">
                <p className="font-semibold text-gray-900">{collector.name}</p>
                <p className="text-gray-700">{collector.address}</p>
              </div>
              {collector.phone && (
                <p className="mt-3 text-sm text-gray-500 flex items-center gap-1">
                  <Phone className="size-3.5" />
                  Phone: {collector.phone}
                </p>
              )}
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="mb-16">
          <Card className="bg-[#1f2937] text-white border-0">
            <CardContent className="pt-8 pb-8 text-center">
              <Shield className="size-10 text-[#3b82f6] mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">
                Generate Your Response Letter
              </h3>
              <p className="text-gray-300 mb-6 max-w-lg mx-auto">
                Create a professionally-worded, legally-compliant letter to send
                to {collector.name}. Choose from debt validation, cease
                communication, or FDCPA violation complaint letters.
              </p>
              <Link href="/defend">
                <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-lg px-8 h-12 rounded-lg">
                  Generate Your Response Letter
                  <ArrowRight className="size-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>

        {/* Related Collectors */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Other Debt Collectors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedCollectors.map((related) => (
              <Link
                key={related.slug}
                href={`/collectors/${related.slug}`}
                className="block"
              >
                <Card className="h-full hover:shadow-md transition-shadow border-gray-200">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold text-gray-900">
                      {related.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm text-gray-600 line-clamp-2">
                      {related.description}
                    </CardDescription>
                    <span className="inline-flex items-center gap-1 mt-3 text-sm text-[#3b82f6] font-medium">
                      Learn More <ArrowRight className="size-3.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
