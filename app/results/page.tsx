"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ResultsPage() {
  const searchParams = useSearchParams();

  const score = Number(searchParams.get("score") || 0);
  const total = Number(searchParams.get("total") || 30);
  const questions = Number(searchParams.get("questions") || 3);

  const percentage = Math.round((score / total) * 100);

  let resultLabel = "Needs Practice";
  let resultMessage = "You need to revise the concepts and try again.";

  if (percentage >= 75) {
    resultLabel = "Excellent";
    resultMessage = "Great work! You answered most questions well.";
  } else if (percentage >= 50) {
    resultLabel = "Good";
    resultMessage = "Nice attempt. You understood some concepts, but can improve.";
  } else if (percentage >= 25) {
    resultLabel = "Keep Practicing";
    resultMessage = "You got a few points. Revise the chapter and try again.";
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-medium text-blue-600">Practice Complete</p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Your Results
          </h1>

          <p className="mt-4 text-slate-600">{resultMessage}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-blue-50 p-5">
              <p className="text-sm text-slate-600">Overall Score</p>
              <p className="mt-2 text-3xl font-bold text-blue-700">
                {score}/{total}
              </p>
            </div>

            <div className="rounded-2xl bg-green-50 p-5">
              <p className="text-sm text-slate-600">Percentage</p>
              <p className="mt-2 text-3xl font-bold text-green-700">
                {percentage}%
              </p>
            </div>

            <div className="rounded-2xl bg-purple-50 p-5">
              <p className="text-sm text-slate-600">Result</p>
              <p className="mt-2 text-3xl font-bold text-purple-700">
                {resultLabel}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6 text-left">
            <h2 className="text-lg font-semibold">Feedback Summary</h2>

            <ul className="mt-4 space-y-3 text-slate-700">
              <li>✅ You attempted {questions} questions.</li>
              <li>📊 Your score was {score} out of {total}.</li>
              <li>💡 Revise the missing keywords shown after each answer.</li>
              <li>🚀 Later, AI will generate more accurate feedback.</li>
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/setup"
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Practice Again
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}