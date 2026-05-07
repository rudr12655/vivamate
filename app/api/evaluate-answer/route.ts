import { NextResponse } from "next/server";

function normalizeText(text: string) {
  return text
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[^a-z0-9= ]/g, "")
    .trim();
}

function isKeywordMatched(studentAnswer: string, keyword: string) {
  const answer = normalizeText(studentAnswer);
  const key = normalizeText(keyword);

  if (answer.includes(key)) {
    return true;
  }

  const alternatives: Record<string, string[]> = {
    "potential difference": ["voltage"],
    "directly proportional": ["proportional"],
    "constant temperature": ["temperature remains constant", "same temperature"],
    "v = ir": ["v=ir", "v ir"],
    "f = ma": ["f=ma", "f ma"],
    "same current": ["current is same"],
    "low resistance": ["very low resistance"],
    "cross section": ["area of cross section"],
    "structured query language": ["sql"],
  };

  const possibleMatches = alternatives[key];

  if (!possibleMatches) {
    return false;
  }

  return possibleMatches.some((word) => answer.includes(normalizeText(word)));
}

function isTooShortOrInvalid(answer: string) {
  const cleanAnswer = normalizeText(answer);

  if (cleanAnswer.length < 15) {
    return true;
  }

  const words = cleanAnswer.split(" ").filter(Boolean);

  if (words.length < 4) {
    return true;
  }

  const nonsenseAnswers = [
    "abc",
    "abcd",
    "wrong",
    "i dont know",
    "idk",
    "no idea",
    "nothing",
    "asdf",
    "test",
  ];

  return nonsenseAnswers.includes(cleanAnswer);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { question, expectedKeywords, studentAnswer } = body;

    if (!studentAnswer || !Array.isArray(expectedKeywords)) {
      return NextResponse.json(
        {
          question,
          score: 0,
          feedback: "Invalid answer data received.",
          matchedKeywords: [],
          missingKeywords: expectedKeywords || [],
        },
        { status: 400 }
      );
    }

    if (isTooShortOrInvalid(studentAnswer)) {
      return NextResponse.json({
        question,
        score: 0,
        feedback:
          "Your answer is too short or does not explain the concept properly. Try writing the answer in 2-3 clear lines.",
        matchedKeywords: [],
        missingKeywords: expectedKeywords,
        betterAnswer:
          "Try to explain the concept using proper keywords and a complete sentence.",
      });
    }

    const matchedKeywords = expectedKeywords.filter((keyword: string) =>
      isKeywordMatched(studentAnswer, keyword)
    );

    const missingKeywords = expectedKeywords.filter(
      (keyword: string) => !isKeywordMatched(studentAnswer, keyword)
    );

    const matchRatio = matchedKeywords.length / expectedKeywords.length;

    let score = Math.round(matchRatio * 10);

    // Stricter rule: if less than half keywords match, keep score low
    if (matchRatio < 0.5) {
      score = Math.min(score, 3);
    }

    let feedback = "";

    if (score >= 7) {
      feedback =
        "Good answer! You covered most of the important points. Try adding one clear example to make it even better.";
    } else if (score >= 4) {
      feedback =
        "Decent attempt. You understood the basic idea, but missed some important keywords. Try to include the main terms from the chapter.";
    } else {
      feedback =
        "Good try, but your answer needs more key points. Revise the concept and try explaining it again in simple words.";
    }

    return NextResponse.json({
      question,
      score,
      feedback,
      matchedKeywords,
      missingKeywords,
      betterAnswer:
        "Try to answer using the important keywords and explain the concept in 2-3 clear lines.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        score: 0,
        feedback: "Something went wrong while evaluating the answer.",
        matchedKeywords: [],
        missingKeywords: [],
      },
      { status: 500 }
    );
  }
}