"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const sampleQuestions = [
  {
    question: "What is Ohm's Law?",
    expectedKeywords: ["current", "potential difference", "resistance", "V = IR"],
  },
  {
    question: "What is electric current?",
    expectedKeywords: ["flow", "charge", "ampere"],
  },
  {
    question: "What is resistance?",
    expectedKeywords: ["opposes", "current", "ohm"],
  },
];

export default function PracticePage() {
    const router = useRouter();
  const searchParams = useSearchParams();

  const classLevel = searchParams.get("classLevel") || "10";
  const subject = searchParams.get("subject") || "Science";
  const chapter = searchParams.get("chapter") || "Electricity";
  const difficulty = searchParams.get("difficulty") || "Medium";

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [studentAnswer, setStudentAnswer] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [score, setScore] = useState<number | null>(null);

  const currentQuestion = sampleQuestions[currentQuestionIndex];

  function handleSubmitAnswer() {
    const answerLower = studentAnswer.toLowerCase();

    const matchedKeywords = currentQuestion.expectedKeywords.filter((keyword) =>
      answerLower.includes(keyword.toLowerCase())
    );

    const calculatedScore = Math.round(
      (matchedKeywords.length / currentQuestion.expectedKeywords.length) * 10
    );

    setScore(calculatedScore);

    if (calculatedScore >= 7) {
      setFeedback(
        "Good answer! You covered most of the important points. Try adding one clear example to make it even better."
      );
    } else if (calculatedScore >= 4) {
      setFeedback(
        "Decent attempt. You understood the basic idea, but missed some important keywords."
      );
    } else {
      setFeedback(
        "Good try. Your answer needs more key points. Revise the concept once and try again."
      );
    }
  }

  function handleNextQuestion() {
    setStudentAnswer("");
    setFeedback(null);
    setScore(null);

    if (currentQuestionIndex < sampleQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      router.push("/results");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">
            Class {classLevel} • {subject} • {chapter}
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Viva Practice
          </h1>

          <p className="mt-3 text-slate-600">Difficulty: {difficulty}</p>
        </div>

        <div className="mb-4 rounded-full bg-slate-200">
          <div
            className="rounded-full bg-blue-600 px-3 py-1 text-center text-sm font-medium text-white"
            style={{
              width: `${((currentQuestionIndex + 1) / sampleQuestions.length) * 100}%`,
            }}
          >
            {currentQuestionIndex + 1}/{sampleQuestions.length}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="mb-3 text-sm font-medium text-slate-500">
            Question {currentQuestionIndex + 1}
          </p>

          <h2 className="text-2xl font-semibold">
            {currentQuestion.question}
          </h2>

          <textarea
            value={studentAnswer}
            onChange={(event) => setStudentAnswer(event.target.value)}
            placeholder="Type your answer here..."
            className="mt-6 min-h-40 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            onClick={handleSubmitAnswer}
            disabled={!studentAnswer.trim()}
            className="mt-4 w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            Submit Answer
          </button>

          {feedback && score !== null && (
            <div className="mt-6 rounded-2xl bg-blue-50 p-5">
              <p className="text-lg font-semibold text-blue-700">
                Score: {score}/10
              </p>

              <p className="mt-2 text-slate-700">{feedback}</p>

              <div className="mt-4">
                <p className="font-medium text-slate-900">
                  Expected keywords:
                </p>

                <div className="mt-2 flex flex-wrap gap-2">
                  {currentQuestion.expectedKeywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full bg-white px-3 py-1 text-sm text-slate-700"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={handleNextQuestion}
                className="mt-5 w-full rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
              >
                {currentQuestionIndex < sampleQuestions.length - 1
                  ? "Next Question"
                  : "Finish Practice"}
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}