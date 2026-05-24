import { NextRequest } from "next/server";
import {
  generateLetter,
  LetterType,
  CollectorInfo,
  DebtInfo,
  UserInfo,
  ViolationDetail,
} from "@/lib/generate-letter";

export const runtime = "nodejs";

interface GenerateRequestBody {
  letterType: LetterType;
  collectorInfo: CollectorInfo;
  debtInfo: DebtInfo;
  userInfo: UserInfo;
  violations?: ViolationDetail[];
  communicationHistory?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequestBody = await request.json();

    const { letterType, collectorInfo, debtInfo, userInfo, violations } = body;

    if (!letterType || !collectorInfo || !debtInfo || !userInfo) {
      return Response.json(
        { error: "Missing required fields: letterType, collectorInfo, debtInfo, userInfo" },
        { status: 400 }
      );
    }

    const validTypes: LetterType[] = ["validation", "cease", "violation"];
    if (!validTypes.includes(letterType)) {
      return Response.json(
        { error: `Invalid letterType. Must be one of: ${validTypes.join(", ")}` },
        { status: 400 }
      );
    }

    if (!collectorInfo.name || !collectorInfo.address || !collectorInfo.city || !collectorInfo.state || !collectorInfo.zip) {
      return Response.json(
        { error: "collectorInfo must include name, address, city, state, and zip" },
        { status: 400 }
      );
    }

    if (!userInfo.name || !userInfo.address || !userInfo.city || !userInfo.state || !userInfo.zip) {
      return Response.json(
        { error: "userInfo must include name, address, city, state, and zip" },
        { status: 400 }
      );
    }

    if (!debtInfo.originalCreditor || !debtInfo.amount) {
      return Response.json(
        { error: "debtInfo must include originalCreditor and amount" },
        { status: 400 }
      );
    }

    const letter = await generateLetter({
      letterType,
      collectorInfo,
      debtInfo,
      userInfo,
      violations,
    });

    return Response.json({ letter, letterType });
  } catch (error) {
    console.error("Letter generation error:", error);

    if (error instanceof SyntaxError) {
      return Response.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    return Response.json(
      { error: "Failed to generate letter. Please try again." },
      { status: 500 }
    );
  }
}
