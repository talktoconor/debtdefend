import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Generate Your Letter | DebtDefend",
  description:
    "Generate legally-backed letters to fight debt collectors. Debt validation letters, cease communication demands, and FDCPA violation complaints — all customized to your situation.",
};

export default function DefendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
