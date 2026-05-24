"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ArrowRight,
  ArrowLeft,
  FileText,
  Mail,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

interface Question {
  id: string;
  text: string;
  section: string;
  sectionTitle: string;
  description: string;
}

interface Violation {
  section: string;
  title: string;
  description: string;
}

const questions: Question[] = [
  {
    id: "inconvenient-times",
    text: "Did they call you before 8:00 AM or after 9:00 PM?",
    section: "§805(a)(1)",
    sectionTitle: "Communication at Inconvenient Times",
    description:
      "Debt collectors may not contact you at unusual times. Calls before 8 AM or after 9 PM in your local time zone are presumed inconvenient.",
  },
  {
    id: "threaten-arrest",
    text: "Did they threaten you with arrest or jail?",
    section: "§807(4)",
    sectionTitle: "Threat of Illegal Action",
    description:
      "Consumer debt is a civil matter. Collectors cannot threaten arrest, imprisonment, or criminal prosecution for unpaid debts.",
  },
  {
    id: "abusive-language",
    text: "Did they use profane or abusive language?",
    section: "§806(2)",
    sectionTitle: "Use of Obscene or Profane Language",
    description:
      "Collectors may not use obscene, profane, or abusive language or language the natural consequence of which is to abuse the hearer.",
  },
  {
    id: "workplace-calls",
    text: "Did they call your workplace after you told them not to?",
    section: "§805(a)(3)",
    sectionTitle: "Communication at Workplace",
    description:
      "Collectors cannot contact you at work if they know your employer disapproves or if you have told them not to call there.",
  },
  {
    id: "third-party-disclosure",
    text: "Did they discuss your debt with family, friends, or coworkers?",
    section: "§805(b)",
    sectionTitle: "Third-Party Disclosure",
    description:
      "Collectors may only contact third parties to locate you. They cannot reveal the existence of a debt or discuss details with anyone except you, your attorney, or your spouse.",
  },
  {
    id: "misrepresent-amount",
    text: "Did they claim you owe more than you actually do?",
    section: "§807(2)(A)",
    sectionTitle: "False Representation of Debt Amount",
    description:
      "Collectors cannot misrepresent the character, amount, or legal status of any debt, including inflating balances or adding unauthorized fees.",
  },
  {
    id: "failed-to-identify",
    text: "Did they fail to identify themselves as debt collectors?",
    section: "§807(11)",
    sectionTitle: "Failure to Disclose Collector Identity",
    description:
      'In every communication, collectors must state they are attempting to collect a debt and any information will be used for that purpose (the "mini-Miranda" disclosure).',
  },
  {
    id: "continued-after-cease",
    text: "Did they continue calling after you sent a written cease communication request?",
    section: "§805(c)",
    sectionTitle: "Violation of Cease Communication",
    description:
      "After receiving a written cease communication notice, collectors must stop all contact except one final notice or legal action notification.",
  },
  {
    id: "time-barred-collection",
    text: "Did they try to collect a debt that’s past the statute of limitations?",
    section: "§807(2)(A)",
    sectionTitle: "Collection of Time-Barred Debt via Lawsuit or Threat",
    description:
      "Collectors cannot sue or threaten to sue on time-barred debts. Threatening legal action they cannot take is a false representation.",
  },
  {
    id: "empty-legal-threats",
    text: "Did they threaten legal action they cannot or will not take?",
    section: "§807(5)",
    sectionTitle: "Threat of Action Not Intended",
    description:
      "Collectors cannot threaten to take any action that cannot legally be taken or that is not intended to be taken, such as wage garnishment without a court judgment.",
  },
];

const violationMap: Record<string, Violation> = {
  "inconvenient-times": {
    section: "§805(a)(1)",
    title: "Communication at Inconvenient Times",
    description:
      "Contacting you before 8 AM or after 9 PM violates the FDCPA prohibition on communication at unusual or inconvenient times.",
  },
  "threaten-arrest": {
    section: "§807(4)",
    title: "Threat of Illegal Action",
    description:
      "Threatening arrest or imprisonment for consumer debt is a false, deceptive, and misleading representation. You cannot be jailed for unpaid debt.",
  },
  "abusive-language": {
    section: "§806(2)",
    title: "Use of Obscene or Profane Language",
    description:
      "The use of profane, obscene, or abusive language by a debt collector violates the FDCPA prohibition on harassment and abuse.",
  },
  "workplace-calls": {
    section: "§805(a)(3)",
    title: "Prohibited Workplace Communication",
    description:
      "Continuing to contact you at work after being informed not to is a violation of restrictions on communication at your place of employment.",
  },
  "third-party-disclosure": {
    section: "§805(b)",
    title: "Improper Third-Party Communication",
    description:
      "Revealing the existence of your debt to third parties (other than your spouse or attorney) is a violation of third-party communication restrictions.",
  },
  "misrepresent-amount": {
    section: "§807(2)(A)",
    title: "False Representation of Debt Amount",
    description:
      "Claiming you owe more than you do is a false, deceptive, or misleading representation of the amount of a debt.",
  },
  "failed-to-identify": {
    section: "§807(11)",
    title: "Failure to Provide Mini-Miranda Disclosure",
    description:
      "Failing to disclose that they are a debt collector and that any information will be used for debt collection purposes violates mandatory disclosure requirements.",
  },
  "continued-after-cease": {
    section: "§805(c)",
    title: "Violation of Cease Communication Request",
    description:
      "Continuing to contact you after receiving your written cease communication request violates your statutory right to stop collector communications.",
  },
  "time-barred-collection": {
    section: "§807(2)(A)",
    title: "Collection or Threat on Time-Barred Debt",
    description:
      "Suing or threatening to sue on a debt that is past the statute of limitations constitutes a false representation of the legal status of the debt.",
  },
  "empty-legal-threats": {
    section: "§807(5)",
    title: "Threat of Action Not Intended or Not Possible",
    description:
      "Threatening to take action that cannot legally be taken or that is not intended to be taken is a prohibited deceptive practice.",
  },
};

export default function ViolationCheckerPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean | null>>({});
  const [showResults, setShowResults] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];

  function handleAnswer(answer: boolean) {
    const newAnswers = { ...answers, [question.id]: answer };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  }

  function handleBack() {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  }

  function resetChecker() {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setEmail("");
    setEmailSubmitted(false);
  }

  function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setEmailSubmitted(true);
    }
  }

  const violations = Object.entries(answers)
    .filter(([, value]) => value === true)
    .map(([key]) => violationMap[key])
    .filter(Boolean);

  const hasViolations = violations.length > 0;

  if (showResults) {
    return (
      <div className="flex flex-col min-h-screen bg-white">
        <section className="bg-[#1f2937] text-white py-12 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Scale className="size-12 text-[#3b82f6] mx-auto mb-4" />
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Your Violation Report
            </h1>
            <p className="text-gray-300">
              Based on your answers, here is what we found.
            </p>
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-6 py-10 space-y-8 w-full">
          {hasViolations ? (
            <>
              {/* Violations Found */}
              <Card className="border-l-4 border-l-red-500">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700">
                    <AlertTriangle className="size-6" />
                    {violations.length} Potential FDCPA Violation
                    {violations.length > 1 ? "s" : ""} Identified
                  </CardTitle>
                  <CardDescription>
                    The collector&apos;s behavior may have violated federal law.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {violations.map((violation) => (
                      <div
                        key={violation.section + violation.title}
                        className="flex items-start gap-3 p-3 bg-red-50 rounded-lg"
                      >
                        <XCircle className="size-5 text-red-500 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-semibold text-[#1f2937] text-sm">
                            <Badge
                              variant="outline"
                              className="mr-2 text-red-700 border-red-300"
                            >
                              {violation.section}
                            </Badge>
                            {violation.title}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {violation.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Damages Estimate */}
              <Card className="border-l-4 border-l-[#22c55e]">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">
                      You may be entitled to
                    </p>
                    <p className="text-4xl font-bold text-[#22c55e]">
                      $1,000+
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      per violation in statutory damages, plus actual damages
                      and attorney&apos;s fees
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-[#1f2937] text-white">
                <CardContent className="pt-6 text-center">
                  <h3 className="text-xl font-bold mb-2">
                    Hold Them Accountable
                  </h3>
                  <p className="text-gray-300 mb-6 text-sm">
                    Generate a professional FDCPA violation complaint letter
                    documenting each violation and demanding compensation.
                  </p>
                  <Link href="/defend?type=violation">
                    <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-base px-6 h-11 rounded-lg">
                      Generate Your FDCPA Complaint &mdash; $49
                      <ArrowRight className="size-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              {/* No Violations */}
              <Card className="border-l-4 border-l-[#3b82f6]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#1f2937]">
                    <CheckCircle className="size-6 text-[#3b82f6]" />
                    No Clear Violations Identified
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Based on your answers, we did not identify clear FDCPA
                    violations. However, if the collector&apos;s behavior felt
                    wrong or intimidating, there may be additional facts or
                    circumstances that constitute a violation. Consumer rights
                    attorneys offer free consultations and can evaluate your
                    specific situation.
                  </p>
                </CardContent>
              </Card>

              {/* Still Show CTA */}
              <Card>
                <CardContent className="pt-6 text-center">
                  <h3 className="text-lg font-bold text-[#1f2937] mb-2">
                    Still Want to Take Action?
                  </h3>
                  <p className="text-gray-600 mb-6 text-sm">
                    Even without clear violations, you can demand the collector
                    validate your debt. Many debts are uncollectable or
                    inaccurate — a validation letter forces them to prove it.
                  </p>
                  <Link href="/defend?type=validation">
                    <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-6 h-10 rounded-lg">
                      <FileText className="size-4 mr-2" />
                      Generate a Validation Letter
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </>
          )}

          <Separator />

          {/* Email Capture */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Mail className="size-5 text-[#3b82f6] mt-1 shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-[#1f2937] mb-1">
                    Get a Free Copy of Your Violation Report
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    We will email you a summary of your results with next steps
                    and resources for fighting back.
                  </p>
                  {emailSubmitted ? (
                    <div className="flex items-center gap-2 text-[#22c55e]">
                      <CheckCircle className="size-5" />
                      <span className="text-sm font-medium">
                        Report sent! Check your inbox.
                      </span>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleEmailSubmit}
                      className="flex gap-2 flex-col sm:flex-row"
                    >
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="flex-1"
                      />
                      <Button
                        type="submit"
                        className="bg-[#3b82f6] hover:bg-[#2563eb] text-white"
                      >
                        Send Report
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Start Over */}
          <div className="text-center">
            <button
              onClick={resetChecker}
              className="text-sm text-[#3b82f6] hover:underline"
            >
              Start over with new answers
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#1f2937] text-white py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <Shield className="size-12 text-[#3b82f6] mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Free FDCPA Violation Checker
          </h1>
          <p className="text-gray-300 text-lg">
            Answer a few questions to find out if a debt collector broke the law
          </p>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="bg-[#f8fafc] border-b border-gray-200 py-4 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-2xl w-full space-y-8">
          <Card className="shadow-lg">
            <CardHeader className="text-center pb-2">
              <Badge variant="outline" className="mx-auto mb-3 text-xs">
                FDCPA {question.section} &mdash; {question.sectionTitle}
              </Badge>
              <CardTitle className="text-xl md:text-2xl text-[#1f2937] leading-snug">
                {question.text}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 text-center mb-8">
                {question.description}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  onClick={() => handleAnswer(true)}
                  className="w-full sm:w-40 h-12 text-base bg-red-500 hover:bg-red-600 text-white rounded-lg"
                >
                  <XCircle className="size-5 mr-2" />
                  Yes
                </Button>
                <Button
                  onClick={() => handleAnswer(false)}
                  variant="outline"
                  className="w-full sm:w-40 h-12 text-base rounded-lg"
                >
                  <CheckCircle className="size-5 mr-2" />
                  No
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#3b82f6] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="size-4" />
              Previous
            </button>
            <span className="text-xs text-gray-400">
              Your answers are not stored or shared
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
