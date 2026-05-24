"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Shield,
  FileText,
  AlertTriangle,
  Loader2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type LetterType =
  | "debt-validation"
  | "cease-communication"
  | "fdcpa-violation"
  | "complete-bundle";

interface FormData {
  // Step 1
  letterType: LetterType | "";
  // Step 2
  collectorName: string;
  collectorStreet: string;
  collectorCity: string;
  collectorState: string;
  collectorZip: string;
  referenceNumber: string;
  // Step 3
  originalCreditor: string;
  amountClaimed: string;
  debtType: string;
  // Step 4
  violations: string[];
  violationOtherDetails: string;
  // Step 5
  contactCount: string;
  contactPeriod: string;
  hasEvidence: string;
  // Step 6
  yourName: string;
  yourStreet: string;
  yourCity: string;
  yourState: string;
  yourZip: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const LETTER_OPTIONS = [
  {
    value: "debt-validation" as LetterType,
    label: "Debt Validation Letter",
    price: "$29",
    description:
      "Forces the collector to prove the debt is yours and the amount is correct. They must stop all collection until they provide written verification.",
  },
  {
    value: "cease-communication" as LetterType,
    label: "Cease Communication Letter",
    price: "$29",
    description:
      "Legally demands the collector stop contacting you by phone, mail, email, or any other means. Violations after receipt carry penalties.",
  },
  {
    value: "fdcpa-violation" as LetterType,
    label: "FDCPA Violation Complaint",
    price: "$49",
    description:
      "Documents specific Fair Debt Collection Practices Act violations and puts the collector on notice that you may pursue statutory damages.",
  },
  {
    value: "complete-bundle" as LetterType,
    label: "Complete Defense Bundle",
    price: "$79",
    description:
      "All three letters plus a customized timeline of actions and a complaint template for the CFPB and your state attorney general.",
  },
];

const DEBT_TYPES = [
  "Medical",
  "Credit Card",
  "Student Loan",
  "Auto Loan",
  "Utility",
  "Phone/Telecom",
  "Other",
];

const VIOLATION_OPTIONS = [
  { id: "early-late-calls", label: "Called before 8am or after 9pm" },
  { id: "threatened-arrest", label: "Threatened arrest or jail" },
  { id: "profane-language", label: "Used profane/abusive language" },
  { id: "called-workplace", label: "Called workplace after told to stop" },
  { id: "contacted-third-parties", label: "Contacted third parties about debt" },
  { id: "misrepresented-amount", label: "Misrepresented debt amount" },
  {
    id: "no-validation-notice",
    label: "Failed to send written validation notice",
  },
  {
    id: "continued-after-dispute",
    label: "Continued collecting after written dispute",
  },
  {
    id: "time-barred-debt",
    label: "Attempted to collect on expired/time-barred debt",
  },
  { id: "other", label: "Other" },
];

const CONTACT_PERIODS = [
  { value: "past-week", label: "Past week" },
  { value: "past-month", label: "Past month" },
  { value: "past-3-months", label: "Past 3 months" },
  { value: "past-6-months", label: "Past 6 months" },
  { value: "past-year", label: "Past year" },
];

const TOTAL_STEPS = 6;

// ─── Component ────────────────────────────────────────────────────────────────

export default function DefendPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    letterType: "",
    collectorName: "",
    collectorStreet: "",
    collectorCity: "",
    collectorState: "",
    collectorZip: "",
    referenceNumber: "",
    originalCreditor: "",
    amountClaimed: "",
    debtType: "",
    violations: [],
    violationOtherDetails: "",
    contactCount: "",
    contactPeriod: "",
    hasEvidence: "",
    yourName: "",
    yourStreet: "",
    yourCity: "",
    yourState: "",
    yourZip: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState<string | null>(null);
  const [generateError, setGenerateError] = useState<string | null>(null);

  // Determine actual steps (skip step 4 if not needed)
  const showViolationsStep =
    formData.letterType === "fdcpa-violation" ||
    formData.letterType === "complete-bundle";

  function getActualStep(displayStep: number): number {
    if (!showViolationsStep && displayStep >= 4) {
      return displayStep + 1;
    }
    return displayStep;
  }

  function getDisplayStepCount(): number {
    return showViolationsStep ? 6 : 5;
  }

  function getProgressValue(): number {
    return (step / getDisplayStepCount()) * 100;
  }

  // ─── Validation ───────────────────────────────────────────────────────

  function validateStep(currentStep: number): boolean {
    const newErrors: Record<string, string> = {};
    const actualStep = getActualStep(currentStep);

    switch (actualStep) {
      case 1:
        if (!formData.letterType) {
          newErrors.letterType = "Please select a letter type";
        }
        break;
      case 2:
        if (!formData.collectorName.trim()) {
          newErrors.collectorName = "Company name is required";
        }
        break;
      case 3:
        // No required fields — all optional context
        break;
      case 4:
        if (formData.violations.length === 0) {
          newErrors.violations = "Please select at least one violation";
        }
        if (
          formData.violations.includes("other") &&
          !formData.violationOtherDetails.trim()
        ) {
          newErrors.violationOtherDetails =
            "Please describe the other violation";
        }
        break;
      case 5:
        // Optional
        break;
      case 6:
        if (!formData.yourName.trim()) {
          newErrors.yourName = "Your name is required";
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ─── Navigation ───────────────────────────────────────────────────────

  function handleNext() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, getDisplayStepCount()));
  }

  function handleBack() {
    setStep((s) => Math.max(s - 1, 1));
  }

  // ─── Form Updates ─────────────────────────────────────────────────────

  function updateField<K extends keyof FormData>(key: K, value: FormData[K]) {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function toggleViolation(id: string) {
    setFormData((prev) => {
      const violations = prev.violations.includes(id)
        ? prev.violations.filter((v) => v !== id)
        : [...prev.violations, id];
      return { ...prev, violations };
    });
    if (errors.violations) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.violations;
        return next;
      });
    }
  }

  // ─── Submit ───────────────────────────────────────────────────────────

  async function handleGenerate() {
    if (!validateStep(step)) return;

    setIsGenerating(true);
    setGenerateError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to generate letter. Please try again.");
      }

      const data = await res.json();
      setGeneratedLetter(data.letter);
    } catch (err) {
      setGenerateError(
        err instanceof Error ? err.message : "An unexpected error occurred."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleCheckout() {
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          letterType: formData.letterType,
          formData,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to initiate checkout.");
      }

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setGenerateError(
        err instanceof Error ? err.message : "Checkout failed."
      );
    }
  }

  // ─── Step Renders ─────────────────────────────────────────────────────

  function renderStep1() {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">What do you need?</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Choose the type of letter that fits your situation.
          </p>
        </div>
        <RadioGroup
          value={formData.letterType}
          onValueChange={(val: string) =>
            updateField("letterType", val as LetterType)
          }
          className="space-y-3"
        >
          {LETTER_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex items-start gap-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
            >
              <RadioGroupItem value={option.value} className="mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option.label}</span>
                  <span className="text-sm font-semibold text-primary">
                    {option.price}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {option.description}
                </p>
              </div>
            </label>
          ))}
        </RadioGroup>
        {errors.letterType && (
          <p className="text-sm text-destructive">{errors.letterType}</p>
        )}
      </div>
    );
  }

  function renderStep2() {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Collector Information</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Enter the debt collection company&apos;s details from the letter or
            calls you received.
          </p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="collectorName">
              Company Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="collectorName"
              placeholder="e.g. National Credit Recovery Inc."
              value={formData.collectorName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                updateField("collectorName", e.target.value)
              }
            />
            {errors.collectorName && (
              <p className="text-sm text-destructive">{errors.collectorName}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="collectorStreet">Street Address</Label>
            <Input
              id="collectorStreet"
              placeholder="123 Collection Ave"
              value={formData.collectorStreet}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                updateField("collectorStreet", e.target.value)
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="col-span-2 space-y-2">
              <Label htmlFor="collectorCity">City</Label>
              <Input
                id="collectorCity"
                placeholder="City"
                value={formData.collectorCity}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateField("collectorCity", e.target.value)
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="collectorState">State</Label>
              <Input
                id="collectorState"
                placeholder="ST"
                maxLength={2}
                value={formData.collectorState}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateField("collectorState", e.target.value.toUpperCase())
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="collectorZip">Zip</Label>
              <Input
                id="collectorZip"
                placeholder="12345"
                maxLength={10}
                value={formData.collectorZip}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateField("collectorZip", e.target.value)
                }
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="referenceNumber">
              Reference/Account Number from Their Letter
            </Label>
            <Input
              id="referenceNumber"
              placeholder="e.g. REF-2024-88421"
              value={formData.referenceNumber}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                updateField("referenceNumber", e.target.value)
              }
            />
          </div>
        </div>
      </div>
    );
  }

  function renderStep3() {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Debt Information</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Tell us what you know about the alleged debt. This helps make your
            letter more effective.
          </p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="originalCreditor">
              Alleged Original Creditor Name
            </Label>
            <Input
              id="originalCreditor"
              placeholder="e.g. Memorial Hospital, Chase Bank"
              value={formData.originalCreditor}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                updateField("originalCreditor", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amountClaimed">Amount Claimed ($)</Label>
            <Input
              id="amountClaimed"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={formData.amountClaimed}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                updateField("amountClaimed", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Type of Debt</Label>
            <Select
              value={formData.debtType}
              onValueChange={(val) => {
                if (val) updateField("debtType", val);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select debt type" />
              </SelectTrigger>
              <SelectContent>
                {DEBT_TYPES.map((type) => (
                  <SelectItem key={type} value={type.toLowerCase()}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    );
  }

  function renderStep4() {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Violations</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Select all Fair Debt Collection Practices Act violations that apply
            to your situation.
          </p>
        </div>
        <div className="space-y-3">
          {VIOLATION_OPTIONS.map((violation) => (
            <label
              key={violation.id}
              className="flex items-center gap-3 rounded-lg border p-3 cursor-pointer hover:bg-muted/50 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
            >
              <Checkbox
                checked={formData.violations.includes(violation.id)}
                onCheckedChange={() => toggleViolation(violation.id)}
              />
              <span className="text-sm">{violation.label}</span>
            </label>
          ))}
        </div>
        {errors.violations && (
          <p className="text-sm text-destructive">{errors.violations}</p>
        )}
        {formData.violations.includes("other") && (
          <div className="space-y-2">
            <Label htmlFor="violationOther">Describe the other violation</Label>
            <Textarea
              id="violationOther"
              placeholder="Please describe what happened..."
              value={formData.violationOtherDetails}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                updateField("violationOtherDetails", e.target.value)
              }
              rows={3}
            />
            {errors.violationOtherDetails && (
              <p className="text-sm text-destructive">
                {errors.violationOtherDetails}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }

  function renderStep5() {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Communication History</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Help us understand the frequency and pattern of contact from this
            collector.
          </p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contactCount">
              How many times have they contacted you?
            </Label>
            <Input
              id="contactCount"
              type="number"
              min="0"
              placeholder="e.g. 12"
              value={formData.contactCount}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                updateField("contactCount", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Over what time period?</Label>
            <Select
              value={formData.contactPeriod}
              onValueChange={(val) => {
                if (val) updateField("contactPeriod", val);
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select time period" />
              </SelectTrigger>
              <SelectContent>
                {CONTACT_PERIODS.map((period) => (
                  <SelectItem key={period.value} value={period.value}>
                    {period.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Do you have recordings or screenshots?</Label>
            <RadioGroup
              value={formData.hasEvidence}
              onValueChange={(val: string) => updateField("hasEvidence", val)}
              className="flex gap-4"
            >
              <label className="flex items-center gap-2 cursor-pointer">
                <RadioGroupItem value="yes" />
                <span className="text-sm">Yes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <RadioGroupItem value="no" />
                <span className="text-sm">No</span>
              </label>
            </RadioGroup>
          </div>
        </div>
      </div>
    );
  }

  function renderStep6() {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold">Your Information</h2>
          <p className="text-sm text-muted-foreground mt-1">
            This will appear as the sender on your letter. Use your legal name
            and mailing address.
          </p>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="yourName">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="yourName"
              placeholder="Your full legal name"
              value={formData.yourName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                updateField("yourName", e.target.value)
              }
            />
            {errors.yourName && (
              <p className="text-sm text-destructive">{errors.yourName}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="yourStreet">Street Address</Label>
            <Input
              id="yourStreet"
              placeholder="123 Main St, Apt 4B"
              value={formData.yourStreet}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                updateField("yourStreet", e.target.value)
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="col-span-2 space-y-2">
              <Label htmlFor="yourCity">City</Label>
              <Input
                id="yourCity"
                placeholder="City"
                value={formData.yourCity}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateField("yourCity", e.target.value)
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="yourState">State</Label>
              <Input
                id="yourState"
                placeholder="ST"
                maxLength={2}
                value={formData.yourState}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateField("yourState", e.target.value.toUpperCase())
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="yourZip">Zip</Label>
              <Input
                id="yourZip"
                placeholder="12345"
                maxLength={10}
                value={formData.yourZip}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  updateField("yourZip", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  function renderCurrentStep() {
    const actualStep = getActualStep(step);
    switch (actualStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      case 5:
        return renderStep5();
      case 6:
        return renderStep6();
      default:
        return null;
    }
  }

  // ─── Generated Letter Preview ─────────────────────────────────────────

  if (generatedLetter) {
    return (
      <div className="min-h-screen bg-muted/30 py-12 px-4">
        <div className="mx-auto max-w-3xl">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-green-600" />
                <CardTitle>Your Letter is Ready</CardTitle>
              </div>
              <CardDescription>
                Review your generated letter below. Proceed to payment to
                download the final version.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg border bg-white p-6 font-mono text-sm leading-relaxed whitespace-pre-wrap dark:bg-zinc-900">
                {generatedLetter}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={handleCheckout}
                  className="flex-1"
                  size="default"
                >
                  <Shield className="mr-2 size-4" />
                  Proceed to Payment
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setGeneratedLetter(null);
                    setStep(1);
                  }}
                >
                  Start Over
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // ─── Main Form ────────────────────────────────────────────────────────

  const displayStepCount = getDisplayStepCount();
  const isLastStep = step === displayStepCount;

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <FileText className="size-4" />
            Letter Generator
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            Build Your Defense
          </h1>
          <p className="mt-2 text-muted-foreground">
            Answer a few questions and we&apos;ll generate a legally-backed
            letter customized to your situation.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="font-medium">
              Step {step} of {displayStepCount}
            </span>
            <span className="text-muted-foreground">
              {Math.round(getProgressValue())}% complete
            </span>
          </div>
          <Progress value={getProgressValue()} />
        </div>

        {/* Form Card */}
        <Card>
          <CardContent className="pt-6">
            {renderCurrentStep()}

            {/* Error message */}
            {generateError && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                <AlertTriangle className="size-4 shrink-0" />
                {generateError}
              </div>
            )}

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between border-t pt-6">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
              >
                <ArrowLeft className="mr-2 size-4" />
                Back
              </Button>

              {isLastStep ? (
                <Button onClick={handleGenerate} disabled={isGenerating}>
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      Review & Generate
                      <Shield className="ml-2 size-4" />
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={handleNext}>
                  Next
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Trust indicators */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Your information is encrypted and never shared. Letters are generated
          using federal and state debt collection law.
        </p>
      </div>
    </div>
  );
}
