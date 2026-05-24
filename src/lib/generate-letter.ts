import { anthropic } from "./anthropic";

export type LetterType = "validation" | "cease" | "violation";

export interface CollectorInfo {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  accountNumber?: string;
  contactName?: string;
}

export interface DebtInfo {
  originalCreditor: string;
  amount: string;
  accountNumber?: string;
  dateOfFirstContact?: string;
}

export interface UserInfo {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

export interface ViolationDetail {
  description: string;
  date: string;
  fdcpaSection?: string;
}

interface GenerateLetterParams {
  letterType: LetterType;
  collectorInfo: CollectorInfo;
  debtInfo: DebtInfo;
  userInfo: UserInfo;
  violations?: ViolationDetail[];
}

const SYSTEM_PROMPT = `You are a legal document specialist focused on consumer debt rights under the Fair Debt Collection Practices Act (FDCPA), 15 U.S.C. § 1692 et seq. Your role is to generate professional, legally-sound letters that help consumers exercise their rights.

CRITICAL REQUIREMENTS:
1. Always cite specific FDCPA sections by number (e.g., "pursuant to 15 U.S.C. § 1692g(b)")
2. Use formal legal letter formatting with proper salutations and closings
3. Be firm but professional - never threatening or emotional
4. Include specific statutory deadlines where applicable (e.g., the 30-day validation period)
5. Reference the consumer's rights accurately
6. Include a statement that the letter should be considered a formal dispute
7. Never fabricate case law or legal citations that don't exist
8. Always note that communications should cease during validation periods where applicable

KEY FDCPA SECTIONS TO REFERENCE:
- § 1692g: Validation of debts (30-day notice, right to dispute)
- § 1692c(c): Cease communication rights
- § 1692d: Harassment or abuse prohibitions
- § 1692e: False or misleading representations
- § 1692f: Unfair practices
- § 1692k: Civil liability (statutory damages $1,000 per violation)
- § 1692c(a): Communication restrictions (time, place, manner)
- § 1692c(b): Communication with third parties
- § 1692b: Acquisition of location information

FORMAT:
- Output ONLY the letter body text, no markdown formatting
- Use standard business letter format
- Include today's date reference as [DATE] placeholder
- Begin with sender's address block, then recipient address block
- Include a clear subject line with "Re:" prefix
- End with signature block using [SIGNATURE] placeholder
- Keep paragraphs well-spaced for readability`;

function getLetterPrompt(params: GenerateLetterParams): string {
  const { letterType, collectorInfo, debtInfo, userInfo, violations } = params;

  const baseContext = `
Consumer (Sender):
Name: ${userInfo.name}
Address: ${userInfo.address}, ${userInfo.city}, ${userInfo.state} ${userInfo.zip}

Debt Collector (Recipient):
Company: ${collectorInfo.name}
${collectorInfo.contactName ? `Attn: ${collectorInfo.contactName}` : ""}
Address: ${collectorInfo.address}, ${collectorInfo.city}, ${collectorInfo.state} ${collectorInfo.zip}
${collectorInfo.accountNumber ? `Account/Reference #: ${collectorInfo.accountNumber}` : ""}

Debt Information:
Original Creditor: ${debtInfo.originalCreditor}
Amount Claimed: ${debtInfo.amount}
${debtInfo.accountNumber ? `Original Account #: ${debtInfo.accountNumber}` : ""}
${debtInfo.dateOfFirstContact ? `Date of First Contact: ${debtInfo.dateOfFirstContact}` : ""}`;

  switch (letterType) {
    case "validation":
      return `Generate a debt validation request letter based on the following information:

${baseContext}

This letter must:
1. Formally dispute the debt under 15 U.S.C. § 1692g(b)
2. Demand complete validation including: the original signed contract/agreement, complete payment history, proof the collector is licensed in the consumer's state, proof of authority to collect, and the full chain of assignment/ownership
3. Cite the collector's obligation to cease collection until validation is provided per § 1692g(b)
4. Note that any continued collection activity without validation violates the FDCPA
5. Request validation be provided in writing within 30 days
6. State this letter serves as a formal dispute of the alleged debt
7. Remind them that reporting unvalidated debt to credit bureaus violates § 1692e(8)
8. Request all communication be in writing only`;

    case "cease":
      return `Generate a cease communication letter based on the following information:

${baseContext}

This letter must:
1. Formally invoke the consumer's right to cease communication under 15 U.S.C. § 1692c(c)
2. Demand that all communication cease immediately except as permitted under § 1692c(c) (notification of specific remedies, intent to invoke remedies, or cessation of collection)
3. State clearly this is a written notification per the statute
4. Warn that any further contact beyond the permitted exceptions constitutes a violation carrying statutory damages under § 1692k
5. Note that the consumer does not acknowledge the validity of the debt
6. State that this cease request does not constitute an acknowledgment of the debt
7. Request written confirmation that the account has been noted and communication will cease
8. Warn that any violation will be reported to the FTC and state attorney general`;

    case "violation":
      return `Generate an FDCPA violation complaint letter based on the following information:

${baseContext}

Documented Violations:
${
  violations
    ?.map(
      (v, i) =>
        `${i + 1}. ${v.description} (Date: ${v.date}${v.fdcpaSection ? `, Section: ${v.fdcpaSection}` : ""})`
    )
    .join("\n") || "No specific violations provided"
}

This letter must:
1. Document each violation with specific FDCPA section citations
2. Demand immediate cessation of all violating behavior
3. Reference statutory damages of up to $1,000 per violation under § 1692k(a)(2)(A)
4. Reference actual damages under § 1692k(a)(1)
5. Note the consumer's right to attorney's fees under § 1692k(a)(3)
6. State that evidence of violations is being preserved
7. Warn that continued violations will result in formal complaints to the CFPB, FTC, and state attorney general
8. Give a deadline of 15 days to respond in writing
9. Demand a corrective action plan
10. State the consumer reserves all rights to pursue legal action`;

    default:
      throw new Error(`Unknown letter type: ${letterType}`);
  }
}

export async function generateLetter(
  params: GenerateLetterParams
): Promise<string> {
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2000,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: getLetterPrompt(params),
      },
    ],
  });

  const textBlock = message.content.find((block) => block.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("No text content in response");
  }

  return textBlock.text;
}
