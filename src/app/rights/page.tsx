import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Scale,
  Ban,
  Clock,
  FileText,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Gavel,
  ArrowRight,
  Phone,
  CreditCard,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Know Your Rights Under the FDCPA | DebtDefend",
  description:
    "Comprehensive guide to your rights under the Fair Debt Collection Practices Act. Learn what debt collectors can and cannot do, statute of limitations by state, and how to fight back.",
  keywords: [
    "FDCPA rights",
    "debt collector rights",
    "fair debt collection practices act",
    "debt collection laws",
    "statute of limitations debt",
    "debt validation rights",
    "cease communication debt",
    "debt collector violations",
  ],
  openGraph: {
    title: "Know Your Rights Under the FDCPA | DebtDefend",
    description:
      "Your complete guide to the Fair Debt Collection Practices Act. Know what collectors can and cannot do, and how to hold them accountable.",
    type: "website",
  },
};

const stateLimitations: {
  state: string;
  written: number;
  oral: number;
  creditCard: number;
}[] = [
  { state: "Alabama", written: 6, oral: 6, creditCard: 6 },
  { state: "Alaska", written: 3, oral: 3, creditCard: 3 },
  { state: "Arizona", written: 6, oral: 3, creditCard: 6 },
  { state: "Arkansas", written: 5, oral: 5, creditCard: 5 },
  { state: "California", written: 4, oral: 2, creditCard: 4 },
  { state: "Colorado", written: 6, oral: 6, creditCard: 6 },
  { state: "Connecticut", written: 6, oral: 3, creditCard: 6 },
  { state: "Delaware", written: 3, oral: 3, creditCard: 3 },
  { state: "District of Columbia", written: 3, oral: 3, creditCard: 3 },
  { state: "Florida", written: 5, oral: 4, creditCard: 4 },
  { state: "Georgia", written: 6, oral: 4, creditCard: 6 },
  { state: "Hawaii", written: 6, oral: 6, creditCard: 6 },
  { state: "Idaho", written: 5, oral: 4, creditCard: 5 },
  { state: "Illinois", written: 5, oral: 5, creditCard: 5 },
  { state: "Indiana", written: 6, oral: 6, creditCard: 6 },
  { state: "Iowa", written: 5, oral: 5, creditCard: 5 },
  { state: "Kansas", written: 5, oral: 3, creditCard: 5 },
  { state: "Kentucky", written: 5, oral: 5, creditCard: 5 },
  { state: "Louisiana", written: 10, oral: 10, creditCard: 3 },
  { state: "Maine", written: 6, oral: 6, creditCard: 6 },
  { state: "Maryland", written: 3, oral: 3, creditCard: 3 },
  { state: "Massachusetts", written: 6, oral: 6, creditCard: 6 },
  { state: "Michigan", written: 6, oral: 6, creditCard: 6 },
  { state: "Minnesota", written: 6, oral: 6, creditCard: 6 },
  { state: "Mississippi", written: 3, oral: 3, creditCard: 3 },
  { state: "Missouri", written: 5, oral: 5, creditCard: 5 },
  { state: "Montana", written: 5, oral: 5, creditCard: 5 },
  { state: "Nebraska", written: 5, oral: 4, creditCard: 5 },
  { state: "Nevada", written: 6, oral: 4, creditCard: 4 },
  { state: "New Hampshire", written: 3, oral: 3, creditCard: 3 },
  { state: "New Jersey", written: 6, oral: 6, creditCard: 6 },
  { state: "New Mexico", written: 6, oral: 4, creditCard: 4 },
  { state: "New York", written: 6, oral: 6, creditCard: 6 },
  { state: "North Carolina", written: 3, oral: 3, creditCard: 3 },
  { state: "North Dakota", written: 6, oral: 6, creditCard: 6 },
  { state: "Ohio", written: 6, oral: 6, creditCard: 6 },
  { state: "Oklahoma", written: 5, oral: 3, creditCard: 5 },
  { state: "Oregon", written: 6, oral: 6, creditCard: 6 },
  { state: "Pennsylvania", written: 4, oral: 4, creditCard: 4 },
  { state: "Rhode Island", written: 5, oral: 5, creditCard: 5 },
  { state: "South Carolina", written: 3, oral: 3, creditCard: 3 },
  { state: "South Dakota", written: 6, oral: 6, creditCard: 6 },
  { state: "Tennessee", written: 6, oral: 6, creditCard: 6 },
  { state: "Texas", written: 4, oral: 4, creditCard: 4 },
  { state: "Utah", written: 6, oral: 4, creditCard: 6 },
  { state: "Vermont", written: 6, oral: 6, creditCard: 6 },
  { state: "Virginia", written: 5, oral: 3, creditCard: 5 },
  { state: "Washington", written: 6, oral: 3, creditCard: 6 },
  { state: "West Virginia", written: 6, oral: 5, creditCard: 6 },
  { state: "Wisconsin", written: 6, oral: 6, creditCard: 6 },
  { state: "Wyoming", written: 5, oral: 5, creditCard: 5 },
];

export default function RightsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#1f2937] text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Scale className="size-14 text-[#3b82f6] mx-auto mb-5" />
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Know Your Rights Under the FDCPA
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            The Fair Debt Collection Practices Act (15 U.S.C. 1692) protects you
            from abusive, deceptive, and unfair debt collection practices. Here
            is everything you need to know.
          </p>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="bg-[#f8fafc] border-b border-gray-200 py-6 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <a href="#what-they-can-do">What They CAN Do</a>
            </Badge>
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <a href="#what-they-cannot-do">What They CANNOT Do</a>
            </Badge>
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <a href="#validation-rights">Validation Rights</a>
            </Badge>
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <a href="#cease-communication">Cease Communication</a>
            </Badge>
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <a href="#statute-of-limitations">Statute of Limitations</a>
            </Badge>
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <a href="#time-barred-debt">Time-Barred Debt</a>
            </Badge>
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <a href="#credit-report-rules">Credit Report Rules</a>
            </Badge>
            <Badge variant="outline" className="text-sm py-1.5 px-3">
              <a href="#right-to-sue">Your Right to Sue</a>
            </Badge>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-16">
        {/* Section: What Collectors CAN Do */}
        <section id="what-they-can-do">
          <div className="flex items-center gap-3 mb-6">
            <CheckCircle className="size-7 text-[#3b82f6] shrink-0" />
            <h2 className="text-2xl font-bold text-[#1f2937]">
              What Debt Collectors CAN Legally Do
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            While the FDCPA restricts many practices, debt collectors do retain
            certain rights. Understanding these helps you distinguish between
            legal and illegal behavior.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardContent className="pt-4">
                <h3 className="font-semibold text-[#1f2937] mb-2">
                  Contact you about a debt
                </h3>
                <p className="text-sm text-gray-600">
                  They can call, write, email, or text you about a legitimate
                  debt between 8:00 AM and 9:00 PM in your local time zone.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <h3 className="font-semibold text-[#1f2937] mb-2">
                  Report the debt to credit bureaus
                </h3>
                <p className="text-sm text-gray-600">
                  They can report accurate information about the debt to
                  Equifax, Experian, and TransUnion, which can affect your
                  credit score.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <h3 className="font-semibold text-[#1f2937] mb-2">
                  Sue you for the debt
                </h3>
                <p className="text-sm text-gray-600">
                  If the debt is within the statute of limitations, they can
                  file a lawsuit to collect. They must serve you properly.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <h3 className="font-semibold text-[#1f2937] mb-2">
                  Contact third parties to locate you
                </h3>
                <p className="text-sm text-gray-600">
                  They may contact others once to get your address, phone
                  number, or workplace. They cannot discuss the debt.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <h3 className="font-semibold text-[#1f2937] mb-2">
                  Offer settlements
                </h3>
                <p className="text-sm text-gray-600">
                  They can offer to settle the debt for less than the full
                  amount owed. Get any agreement in writing before paying.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <h3 className="font-semibold text-[#1f2937] mb-2">
                  Add interest and fees
                </h3>
                <p className="text-sm text-gray-600">
                  If the original contract or state law allows it, they can
                  add interest, late fees, or collection costs to the balance.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Section: What Collectors CANNOT Do */}
        <section id="what-they-cannot-do">
          <div className="flex items-center gap-3 mb-6">
            <Ban className="size-7 text-red-500 shrink-0" />
            <h2 className="text-2xl font-bold text-[#1f2937]">
              What Debt Collectors CANNOT Do
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            The FDCPA explicitly prohibits the following practices. If a
            collector does any of these, they have violated federal law and you
            may be entitled to damages.
          </p>
          <Accordion>
            <AccordionItem value="timing">
              <AccordionTrigger className="text-base font-semibold">
                Call before 8:00 AM or after 9:00 PM
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 805(a)(1), collectors cannot contact you
                  at unusual times or places known to be inconvenient. The law
                  presumes any contact before 8 AM or after 9 PM local time is
                  inconvenient.
                </p>
                <p>
                  <strong>Example:</strong> A collector calls you at 6:30 AM on
                  a Saturday. This is a clear violation regardless of whether you
                  answered.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="threats">
              <AccordionTrigger className="text-base font-semibold">
                Threaten you with arrest or jail
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 807(4), collectors cannot threaten to take
                  any action that cannot legally be taken. You cannot be
                  arrested for a consumer debt. Debtor&apos;s prisons were
                  abolished in the United States.
                </p>
                <p>
                  <strong>Example:</strong> &quot;If you don&apos;t pay by
                  Friday, we will have the sheriff come arrest you.&quot; This
                  is illegal — consumer debt is a civil matter, not criminal.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="language">
              <AccordionTrigger className="text-base font-semibold">
                Use profane, obscene, or abusive language
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 806(2), collectors cannot use obscene or
                  profane language or language the natural consequence of which
                  is to abuse, harass, or oppress any person.
                </p>
                <p>
                  <strong>Example:</strong> A collector calls you names, uses
                  curse words, or makes demeaning comments about your financial
                  situation.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="workplace">
              <AccordionTrigger className="text-base font-semibold">
                Call your workplace after being told not to
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 805(a)(3), collectors cannot contact you
                  at your place of employment if they know or have reason to
                  know that your employer prohibits such communications.
                </p>
                <p>
                  <strong>Example:</strong> You tell the collector &quot;Do not
                  call me at work&quot; and they continue to call your office
                  line.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="third-parties">
              <AccordionTrigger className="text-base font-semibold">
                Discuss your debt with family, friends, or coworkers
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 805(b), collectors may contact third
                  parties only to obtain your location information. They cannot
                  reveal that you owe a debt or discuss any details about it.
                </p>
                <p>
                  <strong>Example:</strong> A collector calls your mother and
                  says &quot;Your son owes us $5,000 and refuses to pay.&quot;
                  This is a clear violation.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="misrepresent">
              <AccordionTrigger className="text-base font-semibold">
                Misrepresent the amount owed
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 807(2)(A), collectors cannot falsely
                  represent the character, amount, or legal status of any debt.
                  They cannot inflate the balance, add unauthorized fees, or
                  claim you owe more than you do.
                </p>
                <p>
                  <strong>Example:</strong> Your original debt was $1,200 but
                  the collector claims you owe $3,500 without any legitimate
                  basis for the additional charges.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="identify">
              <AccordionTrigger className="text-base font-semibold">
                Fail to identify themselves as debt collectors
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 807(11), in all communications collectors
                  must disclose that they are attempting to collect a debt and
                  that any information obtained will be used for that purpose.
                  This is called the &quot;mini-Miranda&quot; warning.
                </p>
                <p>
                  <strong>Example:</strong> Someone calls and says &quot;You
                  have an outstanding balance&quot; without ever identifying
                  their company or stating they are a debt collector.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="cease-violation">
              <AccordionTrigger className="text-base font-semibold">
                Continue calling after a written cease communication request
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 805(c), if you send a written request to
                  stop contacting you, the collector must cease all
                  communication except to notify you that collection efforts are
                  being terminated, or that specific legal remedies may be
                  invoked.
                </p>
                <p>
                  <strong>Example:</strong> You mail a cease communication
                  letter via certified mail, and the collector keeps calling you
                  three times a week.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="time-barred-collection">
              <AccordionTrigger className="text-base font-semibold">
                Sue or threaten to sue on time-barred debt
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 807(2)(A), collectors cannot threaten
                  legal action they cannot legally take. Filing a lawsuit on a
                  debt that is past the statute of limitations violates this
                  provision.
                </p>
                <p>
                  <strong>Example:</strong> A collector threatens to sue you
                  over a credit card debt from 12 years ago when your state has
                  a 6-year statute of limitations.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="legal-threats">
              <AccordionTrigger className="text-base font-semibold">
                Threaten legal action they cannot or will not take
              </AccordionTrigger>
              <AccordionContent>
                <p>
                  Under FDCPA Section 807(5), collectors cannot threaten to take
                  any action that cannot legally be taken or that is not intended
                  to be taken. Empty threats are illegal.
                </p>
                <p>
                  <strong>Example:</strong> &quot;We are going to garnish your
                  wages starting Monday&quot; when no judgment has been obtained,
                  or &quot;We will seize your home&quot; for an unsecured debt.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <Separator />

        {/* Section: Right to Validation */}
        <section id="validation-rights">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="size-7 text-[#3b82f6] shrink-0" />
            <h2 className="text-2xl font-bold text-[#1f2937]">
              Your Right to Debt Validation
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            Under FDCPA Section 809, you have the right to demand proof that a
            debt is legitimate and that the collector has authority to collect it.
          </p>

          <div className="space-y-6">
            <Card className="border-l-4 border-l-[#3b82f6]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="size-5 text-[#3b82f6]" />
                  The 30-Day Window
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Within 5 days of first contacting you, the collector must send
                  a written notice containing the amount of the debt, the name
                  of the creditor, and a statement of your right to dispute.
                  You then have <strong>30 days</strong> to send a written
                  dispute and request validation. While it is best to act within
                  30 days, you can still dispute a debt after this window.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What to Include in Your Validation Request</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-1 shrink-0" />
                    <span>
                      A clear statement that you dispute the debt and request
                      validation
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-1 shrink-0" />
                    <span>
                      Request for the name and address of the original creditor
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-1 shrink-0" />
                    <span>
                      Request for proof that the collector is authorized to
                      collect the debt (chain of assignment)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-1 shrink-0" />
                    <span>
                      Request for a copy of the original signed agreement
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-1 shrink-0" />
                    <span>
                      Request for a complete payment history showing how the
                      current balance was calculated
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#22c55e]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="size-5 text-amber-500" />
                  What Happens If They Don&apos;t Respond
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Once you dispute and request validation, the collector{" "}
                  <strong>must stop all collection activity</strong> until they
                  provide adequate validation. If they cannot validate the debt,
                  they must stop collecting entirely. If they continue to
                  contact you or report the debt to credit bureaus without
                  validating, they are violating the FDCPA and you can sue.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Section: Cease Communication */}
        <section id="cease-communication">
          <div className="flex items-center gap-3 mb-6">
            <Phone className="size-7 text-[#3b82f6] shrink-0" />
            <h2 className="text-2xl font-bold text-[#1f2937]">
              Your Right to Cease Communication
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            Under FDCPA Section 805(c), you have the absolute right to demand
            that a debt collector stop contacting you entirely.
          </p>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>How It Works</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3 text-gray-600 list-decimal list-inside">
                  <li>
                    Send a written cease communication letter via certified mail
                    with return receipt requested.
                  </li>
                  <li>
                    The collector must stop all communication after receiving
                    your letter.
                  </li>
                  <li>
                    Keep your certified mail receipt and return receipt as proof.
                  </li>
                  <li>
                    Document any contacts after the collector received your
                    letter — each one is a separate violation.
                  </li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-amber-400">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="size-5 text-amber-500" />
                  What They Can Still Do
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-3">
                  Even after receiving a cease communication letter, a collector
                  may still:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">1.</span>
                    <span>
                      Send one final notice stating that collection efforts are
                      being terminated or that they intend to invoke a specific
                      remedy (such as filing a lawsuit).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">2.</span>
                    <span>
                      File a lawsuit against you if the debt is within the
                      statute of limitations. A cease communication letter does
                      not eliminate the debt.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">3.</span>
                    <span>
                      Continue to report the debt to credit bureaus (though you
                      can dispute this with the bureaus directly).
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Section: Statute of Limitations */}
        <section id="statute-of-limitations">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="size-7 text-[#3b82f6] shrink-0" />
            <h2 className="text-2xl font-bold text-[#1f2937]">
              Statute of Limitations by State
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            The statute of limitations (SOL) is the time period during which a
            creditor or debt collector can sue you to collect a debt. Once this
            period expires, the debt becomes &quot;time-barred&quot; — they can
            still ask you to pay, but they cannot sue you.
          </p>

          <Card>
            <CardContent className="pt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-semibold text-[#1f2937]">
                      State
                    </th>
                    <th className="text-center py-3 px-2 font-semibold text-[#1f2937]">
                      Written Contracts
                    </th>
                    <th className="text-center py-3 px-2 font-semibold text-[#1f2937]">
                      Oral Contracts
                    </th>
                    <th className="text-center py-3 px-2 font-semibold text-[#1f2937]">
                      Credit Cards
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stateLimitations.map((item) => (
                    <tr
                      key={item.state}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-2.5 px-2 font-medium text-[#1f2937]">
                        {item.state}
                      </td>
                      <td className="py-2.5 px-2 text-center text-gray-600">
                        {item.written} years
                      </td>
                      <td className="py-2.5 px-2 text-center text-gray-600">
                        {item.oral} years
                      </td>
                      <td className="py-2.5 px-2 text-center text-gray-600">
                        {item.creditCard} years
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
          <p className="text-xs text-gray-500 mt-3">
            Note: Statutes of limitations can change. The clock typically starts
            from the date of your last payment or last account activity. Some
            states restart the clock if you make a partial payment or
            acknowledge the debt in writing. Always verify current laws for your
            state.
          </p>
        </section>

        <Separator />

        {/* Section: Time-Barred Debt */}
        <section id="time-barred-debt">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="size-7 text-amber-500 shrink-0" />
            <h2 className="text-2xl font-bold text-[#1f2937]">
              Time-Barred Debt &amp; Zombie Debt
            </h2>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>What Is Time-Barred Debt?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  A time-barred debt is one where the statute of limitations has
                  expired. The debt still technically exists, but the creditor
                  or collector has lost the legal right to sue you for it. They
                  can still ask you to pay — but they cannot take you to court.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What Is Zombie Debt?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-3">
                  Zombie debt refers to old debts that are &quot;resurrected&quot;
                  by debt buyers who purchase expired accounts for pennies on
                  the dollar, then attempt to collect the full amount. Common
                  types include:
                </p>
                <ul className="space-y-1.5 text-gray-600">
                  <li className="flex items-start gap-2">
                    <XCircle className="size-4 text-red-500 mt-0.5 shrink-0" />
                    <span>Debts discharged in bankruptcy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="size-4 text-red-500 mt-0.5 shrink-0" />
                    <span>Debts already paid in full</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="size-4 text-red-500 mt-0.5 shrink-0" />
                    <span>
                      Debts that belonged to an identity theft victim
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <XCircle className="size-4 text-red-500 mt-0.5 shrink-0" />
                    <span>Debts past the statute of limitations</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-red-400">
              <CardHeader>
                <CardTitle className="text-red-700">
                  Why You Should NOT Pay Time-Barred Debt
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="size-4 text-red-500 mt-0.5 shrink-0" />
                    <span>
                      <strong>Restarts the clock:</strong> In many states,
                      making even a small payment or acknowledging the debt in
                      writing can restart the statute of limitations, giving
                      them the right to sue you again.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="size-4 text-red-500 mt-0.5 shrink-0" />
                    <span>
                      <strong>Re-ages the credit reporting period:</strong> A
                      payment on old debt may cause it to reappear on your
                      credit report with a new date.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="size-4 text-red-500 mt-0.5 shrink-0" />
                    <span>
                      <strong>Partial payment is not settlement:</strong>{" "}
                      Paying part of a time-barred debt does not eliminate the
                      rest — it can actually expose you to a new lawsuit for
                      the remainder.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Section: Credit Report Rules */}
        <section id="credit-report-rules">
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="size-7 text-[#3b82f6] shrink-0" />
            <h2 className="text-2xl font-bold text-[#1f2937]">
              Credit Report Rules
            </h2>
          </div>

          <div className="space-y-6">
            <Card className="border-l-4 border-l-[#3b82f6]">
              <CardHeader>
                <CardTitle>The 7-Year Rule</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-3">
                  Under the Fair Credit Reporting Act (FCRA), most negative
                  information must be removed from your credit report after{" "}
                  <strong>7 years</strong> from the date of first delinquency.
                  This includes:
                </p>
                <ul className="space-y-1.5 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-0.5 shrink-0" />
                    <span>Late payments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-0.5 shrink-0" />
                    <span>Charge-offs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-0.5 shrink-0" />
                    <span>Collection accounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-0.5 shrink-0" />
                    <span>Repossessions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="size-4 text-[#22c55e] mt-0.5 shrink-0" />
                    <span>Foreclosures</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>When Does Debt Fall Off Your Credit Report?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-3">
                  The 7-year clock starts from the <strong>date of first
                  delinquency</strong> — that is the date you first became 30+
                  days late and never caught up. Key facts:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#3b82f6] font-bold shrink-0">
                      1.
                    </span>
                    <span>
                      Selling the debt to a new collector does NOT restart the
                      7-year clock.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#3b82f6] font-bold shrink-0">
                      2.
                    </span>
                    <span>
                      A collector reporting a new account on your credit report
                      with a recent date (re-aging) is illegal under the FCRA.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#3b82f6] font-bold shrink-0">
                      3.
                    </span>
                    <span>
                      Paying or settling an old debt does NOT reset when it
                      falls off (it updates the status, not the removal date).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#3b82f6] font-bold shrink-0">
                      4.
                    </span>
                    <span>
                      Bankruptcies remain for 7 years (Chapter 13) or 10 years
                      (Chapter 7).
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Section: Right to Sue */}
        <section id="right-to-sue">
          <div className="flex items-center gap-3 mb-6">
            <Gavel className="size-7 text-[#3b82f6] shrink-0" />
            <h2 className="text-2xl font-bold text-[#1f2937]">
              Your Right to Sue
            </h2>
          </div>
          <p className="text-gray-600 mb-6">
            Under FDCPA Section 813, if a debt collector violates the law, you
            have the right to sue them in state or federal court within one year
            of the violation.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="text-center">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-[#22c55e] mb-2">
                  $1,000
                </p>
                <p className="text-sm text-gray-600">
                  Statutory damages per lawsuit (regardless of actual harm)
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-[#3b82f6] mb-2">
                  + Actual
                </p>
                <p className="text-sm text-gray-600">
                  Any actual damages you suffered (lost wages, emotional
                  distress, etc.)
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-[#1f2937] mb-2">
                  + Fees
                </p>
                <p className="text-sm text-gray-600">
                  Attorney&apos;s fees and court costs paid by the collector
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-6 border-l-4 border-l-[#22c55e]">
            <CardContent className="pt-4">
              <p className="text-gray-600">
                <strong>Important:</strong> Because the FDCPA allows recovery of
                attorney&apos;s fees, many consumer rights attorneys will take
                your case on contingency — meaning you pay nothing upfront.
                The collector pays your lawyer when you win. Class action
                lawsuits can recover up to $500,000 or 1% of the
                collector&apos;s net worth.
              </p>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* CTA Section */}
        <section className="text-center py-8">
          <h2 className="text-2xl font-bold text-[#1f2937] mb-4">
            Think a Collector Violated Your Rights?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Use our free violation checker to identify potential FDCPA
            violations, then generate a legally-backed complaint letter to hold
            them accountable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/tools/violation-checker">
              <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-base px-6 h-11 rounded-lg">
                <Shield className="size-5 mr-2" />
                Free Violation Checker
                <ArrowRight className="size-4 ml-2" />
              </Button>
            </Link>
            <Link href="/defend">
              <Button
                variant="outline"
                className="text-base px-6 h-11 rounded-lg"
              >
                <FileText className="size-5 mr-2" />
                Generate a Letter
              </Button>
            </Link>
          </div>
        </section>
      </div>

      {/* Disclaimer */}
      <section className="bg-[#f8fafc] border-t border-gray-200 py-8 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs text-gray-500 text-center">
            <strong>Disclaimer:</strong> This page is for informational
            purposes only and does not constitute legal advice. The FDCPA
            information provided is a general overview. Laws change, and court
            interpretations vary by jurisdiction. If you believe your rights
            have been violated, consult with a licensed attorney in your state.
          </p>
        </div>
      </section>
    </div>
  );
}
