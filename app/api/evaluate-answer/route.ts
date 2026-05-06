import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    question: body.question,
    score: 10,
    feedback: "Test mode: evaluate-answer API route is working correctly.",
    matchedKeywords: body.expectedKeywords || [],
    missingKeywords: [],
    betterAnswer: "This is a test response.",
  });
}