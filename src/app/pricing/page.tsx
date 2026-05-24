import Link from "next/link";
import type { Metadata } from "next";
import {
  Shield,
  FileText,
  Phone,
  AlertTriangle,
  CheckCircle,
  Package,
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
  title: "Pricing — DebtDefend | Simple Pricing, Powerful Protection",
  description:
    "Debt validation letters from $29. Cease communication letters, FDCPA violation complaints, and bundle deals. One-time payment, no subscriptions.",
  openGraph: {
    title: "Pricing — DebtDefend",
    description:
      "Fight back against debt collectors from $29. No subscriptions, no hidden fees.",
  },
};

const products = [
  {
    id: "validation",
    name: "Debt Validation Letter",
    price: 29,
    icon: FileText,
    description:
      "Force the collector to prove you actually owe the debt. Under the FDCPA, they must provide written verification — or cease all collection activity.",
    included: [
      "Customized letter citing FDCPA Section 809(b)",
      "Demands full debt verification and documentation",
      "Requires collector to cease activity until validated",
      "Sent via USPS Certified Mail with tracking",
      "Delivery confirmation for your records",
      "PDF copy for your files",
    ],
    highlighted: false,
  },
  {
    id: "cease",
    name: "Cease Communication Letter",
    price: 29,
    icon: Phone,
    description:
      "Legally demand that a collector stop all contact. Once received, they can only notify you of specific legal actions — no more calls, texts, or letters.",
    included: [
      "Customized cease and desist under FDCPA Section 805(c)",
      "Covers all communication channels (phone, mail, email)",
      "Puts collector on legal notice",
      "Sent via USPS Certified Mail with tracking",
      "Delivery confirmation for your records",
      "PDF copy for your files",
    ],
    highlighted: false,
  },
  {
    id: "violation",
    name: "FDCPA Violation Complaint",
    price: 49,
    icon: AlertTriangle,
    description:
      "If a collector broke the law — threats, harassment, calling before 8am or after 9pm, false claims, or contacting your employer — this formal complaint puts them on notice and creates a paper trail for potential legal action.",
    included: [
      "Documents specific FDCPA violations with dates and details",
      "Cites relevant federal law sections",
      "Demands immediate corrective action",
      "Creates official record for potential litigation",
      "Sent via USPS Certified Mail with tracking",
      "PDF copy for your files",
    ],
    highlighted: false,
  },
  {
    id: "bundle",
    name: "Complete Defense Bundle",
    price: 79,
    icon: Package,
    description:
      "Maximum protection: validate the debt, stop all communication, and file a violation complaint. Covers every angle when a collector is being aggressive.",
    included: [
      "All 3 letters customized to your situation",
      "Debt Validation Letter (FDCPA Section 809)",
      "Cease Communication Letter (FDCPA Section 805)",
      "FDCPA Violation Complaint",
      "All sent via USPS Certified Mail with tracking",
      "Complete PDF package for your records",
      "Save $28 vs. purchasing separately",
    ],
    highlighted: true,
  },
];

const faqs = [
  {
    question: "Do I need a lawyer to send these letters?",
    answer:
      "No. The FDCPA gives you the right to send these letters yourself. Our service generates properly formatted, legally-referenced letters that invoke your rights under federal law. For complex situations involving lawsuits, we recommend consulting an attorney.",
  },
  {
    question: "What happens after I send a Debt Validation Letter?",
    answer:
      "The collector has 30 days to provide written verification of the debt, including the original creditor, the amount owed, and proof you owe it. During this time, they must cease all collection activity. If they cannot validate, they must stop collecting entirely.",
  },
  {
    question: "Can collectors still contact me after a Cease Communication Letter?",
    answer:
      "After receiving your cease letter, they can only contact you to confirm they will stop, to notify you of a specific legal remedy (like filing a lawsuit), or to inform you they are terminating collection efforts. All other contact is a federal violation.",
  },
  {
    question: "How are letters delivered?",
    answer:
      "All letters are sent via USPS Certified Mail with Return Receipt Requested. This provides legal proof of delivery — critical if you ever need to demonstrate that the collector received your notice.",
  },
  {
    question: "How long does it take?",
    answer:
      "You can complete the questionnaire in about 5 minutes. Your letter is generated immediately after payment and mailed within 1 business day. USPS Certified Mail typically arrives in 3-5 business days.",
  },
  {
    question: "What if the collector ignores my letter?",
    answer:
      "If a collector continues activity after receiving a valid debt validation request or cease communication notice, they are violating federal law. You may have grounds for a lawsuit and can recover up to $1,000 in statutory damages plus attorney fees under the FDCPA.",
  },
];

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#1f2937] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="size-12 text-[#3b82f6] mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">
            Simple Pricing. Powerful Protection.
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            One-time payment. No subscriptions. No hidden fees. Just
            legally-compliant letters that protect your rights.
          </p>
        </div>
      </section>

      {/* Product Cards */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <Card
                key={product.id}
                className={`flex flex-col ${
                  product.highlighted
                    ? "border-2 border-[#3b82f6] ring-2 ring-[#3b82f6]/20"
                    : "border-gray-200"
                }`}
              >
                {product.highlighted && (
                  <div className="px-4 pt-2">
                    <Badge className="bg-[#3b82f6] text-white text-xs">
                      Recommended
                    </Badge>
                  </div>
                )}
                <CardHeader>
                  <Icon
                    className={`size-8 mb-2 ${
                      product.highlighted
                        ? "text-[#3b82f6]"
                        : "text-[#3b82f6]"
                    }`}
                  />
                  <CardTitle className="text-lg font-semibold text-[#1f2937]">
                    {product.name}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-3xl font-bold text-[#1f2937] mb-4">
                    ${product.price}
                    {product.highlighted && (
                      <span className="text-sm font-normal text-[#22c55e] ml-2">
                        Save $28
                      </span>
                    )}
                  </p>
                  <ul className="space-y-2">
                    {product.included.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <CheckCircle className="size-4 text-[#22c55e] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link
                    href={`/defend?type=${product.id}`}
                    className="w-full"
                  >
                    <Button
                      className={`w-full ${
                        product.highlighted
                          ? "bg-[#3b82f6] hover:bg-[#2563eb] text-white"
                          : "bg-[#1f2937] hover:bg-[#374151] text-white"
                      }`}
                    >
                      {product.highlighted
                        ? "Get the Bundle"
                        : "Get Started"}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Comparison callout */}
      <section className="py-12 px-6 bg-[#f8fafc] border-y border-gray-200">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-[#1f2937] font-medium">
            Credit repair companies charge{" "}
            <span className="font-bold">$79-149/month</span> for months.
          </p>
          <p className="text-lg text-[#3b82f6] font-bold mt-2">
            We charge $29-79 once.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1f2937] text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-200 pb-6">
                <h3 className="font-semibold text-[#1f2937] mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12 px-6 bg-[#1f2937]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to Fight Back?
          </h2>
          <p className="text-gray-300 mb-6">
            You have rights. It takes 5 minutes to exercise them.
          </p>
          <Link href="/defend">
            <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-lg px-8 h-12 rounded-lg">
              Get Started — $29
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
