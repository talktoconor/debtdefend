import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Mail, Truck, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Letter Generated Successfully - DebtDefend",
  description:
    "Your legal letter has been generated and will be sent via certified mail. Check your email for the PDF copy.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Your Letter Has Been Generated!
        </h1>
        <p className="text-gray-600 mb-10">
          Your legal letter is on its way. Here is what happens next.
        </p>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-left mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            What happens next
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                <Mail className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-blue-600">Step 1</span>
                </div>
                <p className="font-medium text-gray-900">Check your email for the PDF</p>
                <p className="text-sm text-gray-500 mt-0.5">
                  A copy of your letter has been sent to your email with the PDF attached.
                  Keep this for your records.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                <Truck className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-amber-600">Step 2</span>
                </div>
                <p className="font-medium text-gray-900">
                  Letter sent via certified mail within 24 hours
                </p>
                <p className="text-sm text-gray-500 mt-0.5">
                  Your letter will be printed and sent via USPS Certified Mail with
                  Return Receipt Requested. You will receive tracking information.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                <Clock className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-purple-600">Step 3</span>
                </div>
                <p className="font-medium text-gray-900">
                  Collector has 30 days to respond
                </p>
                <p className="text-sm text-gray-500 mt-0.5">
                  Under the FDCPA, the collector must validate the debt within 30 days
                  of receiving your letter. All collection activity must cease during
                  this period.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 mb-8">
          <p className="text-sm text-gray-700">
            <strong>Important:</strong> Keep all correspondence from the collector.
            If they continue to contact you after receiving this letter without
            providing proper validation, they may be in violation of the FDCPA.
          </p>
        </div>

        <Link
          href="/rights"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          Learn more about your rights
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
