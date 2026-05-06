import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const { classLevel, subject, chapter, difficulty, count } = body;

  const questions = [
    {
      question:
        "State Ohm's Law and mention the condition under which it is valid.",
      expectedKeywords: [
        "current",
        "potential difference",
        "directly proportional",
        "constant temperature",
        "V = IR",
      ],
    },
    {
      question: "Why is an ammeter connected in series in an electric circuit?",
      expectedKeywords: ["series", "current", "same current", "low resistance"],
    },
    {
      question: "What factors affect the resistance of a conductor?",
      expectedKeywords: [
        "length",
        "area",
        "material",
        "temperature",
        "resistivity",
      ],
    },
  ];

  const selectedQuestions = questions.slice(0, Number(count) || 3);

  return NextResponse.json({
    classLevel,
    subject,
    chapter,
    difficulty,
    questions: selectedQuestions,
  });
}