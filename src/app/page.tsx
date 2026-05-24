import Link from "next/link";
import type { Metadata } from "next";
import {
  Shield,
  FileText,
  Phone,
  AlertTriangle,
  CheckCircle,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "DebtDefend — Fight Back Against Debt Collectors",
  description:
    "Generate legally-compliant letters to stop debt collector harassment. Debt validation, cease communication, and FDCPA violation complaints. One-time fee, no subscriptions.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#1f2937] text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="size-16 text-[#3b82f6] mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Debt Collectors Harassing You?
            <br />
            <span className="text-[#3b82f6]">You Have Rights. Use Them.</span>
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Generate legally-compliant letters that force collectors to follow
            the law — or face consequences. No lawyer needed.
          </p>
          <Link href="/defend">
            <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-lg px-8 h-12 rounded-lg">
              Fight Back — $29
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-6 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold text-[#1f2937]">70M+</span>
            <span className="text-sm text-gray-600">
              Americans have debt in collections
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold text-[#3b82f6]">FDCPA</span>
            <span className="text-sm text-gray-600">
              Protects you from harassment
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold text-[#1f2937]">30 Days</span>
            <span className="text-sm text-gray-600">
              Collectors must prove the debt — or stop collecting
            </span>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1f2937] text-center mb-4">
            Choose Your Defense
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Each letter is customized to your situation and sent via certified
            mail with tracking.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Debt Validation Letter */}
            <Card className="border-gray-200">
              <CardHeader>
                <FileText className="size-10 text-[#3b82f6] mb-2" />
                <CardTitle className="text-lg font-semibold text-[#1f2937]">
                  Debt Validation Letter
                </CardTitle>
                <CardDescription>
                  Force them to prove it
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Under the FDCPA, collectors must provide written verification
                  of the debt. This letter demands they prove it or stop all
                  collection activity.
                </p>
                <p className="text-2xl font-bold text-[#1f2937]">$29</p>
              </CardContent>
              <CardFooter>
                <Link href="/defend?type=validation" className="w-full">
                  <Button className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white">
                    Get Started
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Cease Communication Letter */}
            <Card className="border-gray-200">
              <CardHeader>
                <Phone className="size-10 text-[#3b82f6] mb-2" />
                <CardTitle className="text-lg font-semibold text-[#1f2937]">
                  Cease Communication Letter
                </CardTitle>
                <CardDescription>
                  Make the calls stop
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Legally demand that a collector stop contacting you. Under the
                  FDCPA, they must comply once they receive this notice.
                </p>
                <p className="text-2xl font-bold text-[#1f2937]">$29</p>
              </CardContent>
              <CardFooter>
                <Link href="/defend?type=cease" className="w-full">
                  <Button className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white">
                    Get Started
                  </Button>
                </Link>
              </CardFooter>
            </Card>

            {/* FDCPA Violation Complaint */}
            <Card className="border-gray-200">
              <CardHeader>
                <AlertTriangle className="size-10 text-[#3b82f6] mb-2" />
                <CardTitle className="text-lg font-semibold text-[#1f2937]">
                  FDCPA Violation Complaint
                </CardTitle>
                <CardDescription>
                  If they broke the law
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  If a collector violated your rights — threats, false claims,
                  calling at illegal hours — this formal complaint puts them on
                  notice.
                </p>
                <p className="text-2xl font-bold text-[#1f2937]">$49</p>
              </CardContent>
              <CardFooter>
                <Link href="/defend?type=violation" className="w-full">
                  <Button className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white">
                    Get Started
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Bundle Offer */}
      <section className="bg-[#1f2937] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <Badge className="bg-[#22c55e] text-white mb-4 text-sm px-3 h-6">
            Save $28
          </Badge>
          <h2 className="text-3xl font-bold text-white mb-4">
            All 3 Letters — $79
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Get complete protection: validate the debt, stop the calls, and file
            a complaint if they violated your rights. One purchase, full defense.
          </p>
          <Link href="/defend?type=bundle">
            <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-lg px-8 h-12 rounded-lg">
              Get the Bundle
            </Button>
          </Link>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-16 px-6 bg-[#f8fafc]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#1f2937] mb-8">
            Why DebtDefend?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-xl bg-white border border-gray-200">
              <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
                Credit Repair Companies
              </p>
              <p className="text-3xl font-bold text-[#1f2937] mb-2">
                $79–149<span className="text-lg font-normal">/month</span>
              </p>
              <p className="text-sm text-gray-600">
                Recurring fees for months. Often limited results.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-white border-2 border-[#3b82f6]">
              <p className="text-sm text-[#3b82f6] uppercase tracking-wide mb-2 font-medium">
                DebtDefend
              </p>
              <p className="text-3xl font-bold text-[#1f2937] mb-2">
                $29–79<span className="text-lg font-normal"> once</span>
              </p>
              <p className="text-sm text-gray-600">
                One-time payment. Legally-compliant letter sent via certified
                mail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1f2937] text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-[#3b82f6] text-white flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                1
              </div>
              <h3 className="font-semibold text-[#1f2937] mb-2">
                Answer Questions
              </h3>
              <p className="text-sm text-gray-600">
                Tell us about your situation — the collector, the debt, and what
                happened. Takes about 5 minutes.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-[#3b82f6] text-white flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                2
              </div>
              <h3 className="font-semibold text-[#1f2937] mb-2">
                We Generate Your Letter
              </h3>
              <p className="text-sm text-gray-600">
                Our system creates a customized, legally-compliant letter citing
                the specific laws that protect you.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-[#3b82f6] text-white flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                3
              </div>
              <h3 className="font-semibold text-[#1f2937] mb-2">
                Sent via Certified Mail
              </h3>
              <p className="text-sm text-gray-600">
                Your letter is sent with tracking and delivery confirmation —
                creating a legal paper trail.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Disclaimer */}
      <section className="py-12 px-6 bg-[#f8fafc] border-t border-gray-200">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CheckCircle className="size-5 text-[#22c55e]" />
            <span className="text-sm font-medium text-[#1f2937]">
              Trusted by thousands of consumers
            </span>
          </div>
          <div className="flex items-center justify-center gap-4 mb-6 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <Mail className="size-4" /> Certified mail delivery
            </span>
            <span className="flex items-center gap-1">
              <Shield className="size-4" /> FDCPA compliant
            </span>
          </div>
          <p className="text-xs text-gray-500 max-w-xl mx-auto">
            DebtDefend is not a law firm and does not provide legal advice. Our
            service generates template letters based on federal consumer
            protection laws. For complex legal situations, consult a licensed
            attorney. Results may vary based on your specific circumstances.
          </p>
        </div>
      </section>
    </div>
  );
}
