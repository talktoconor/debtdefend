import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free FDCPA Violation Checker | DebtDefend",
  description:
    "Find out if a debt collector broke the law. Answer simple yes/no questions to identify FDCPA violations and learn how much you may be owed.",
  keywords: [
    "FDCPA violation checker",
    "debt collector violation",
    "debt collection complaint",
    "FDCPA violations",
    "debt collector broke the law",
    "file FDCPA complaint",
    "debt collector harassment",
  ],
  openGraph: {
    title: "Free FDCPA Violation Checker | DebtDefend",
    description:
      "Did a debt collector break the law? Answer a few simple questions to find out if you have an FDCPA claim worth $1,000+.",
    type: "website",
  },
};

export default function ViolationCheckerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
