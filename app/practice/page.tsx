"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type Question = {
  question: string;
  expectedKeywords: string[];
};

export default function PracticePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const classLevel = searchParams.get("classLevel") || "10";
  const subject = searchParams.get("subject") || "Science";
  const chapter = searchParams.get("chapter") || "Electricity";
  const difficulty = searchParams.get("difficulty") || "Medium";
  const count = searchParams.get("count") || "3";

  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [studentAnswer, setStudentAnswer] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [score, setScore] = useState<number | null>(null);

  const [answerScores, setAnswerScores] = useState<number[]>([]);
  const [isCheckingAnswer, setIsCheckingAnswer] = useState(false);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch("/api/generate-questions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            classLevel,
            subject,
            chapter,
            difficulty,
            count,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to generate questions");
        }

        const data = await response.json();
        setQuestions(data.questions || []);
      } catch (error) {
        setError("Something went wrong while generating questions.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchQuestions();
  }, [classLevel, subject, chapter, difficulty, count]);

  const totalScore = answerScores.reduce((sum, item) => sum + item, 0);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
        <section className="mx-auto max-w-3xl">
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-blue-600">VivaMate</p>

            <h1 className="mt-3 text-3xl font-bold">
              Generating your questions...
            </h1>

            <p className="mt-4 text-slate-600">
              Preparing board-level viva questions for Class {classLevel}{" "}
              {subject}.
            </p>
          </div>
        </section>
      </main>
    );
  }

  if (error || questions.length === 0) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
        <section className="mx-auto max-w-3xl">
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h1 className="text-3xl font-bold">Could not load questions</h1>

            <p className="mt-4 text-slate-600">
              {error || "No questions were generated."}
            </p>

            <button
              onClick={() => router.push("/setup")}
              className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
            >
              Go Back
            </button>
          </div>
        </section>
      </main>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const totalPossibleScore = questions.length * 10;

  async function handleSubmitAnswer() {
    if (!studentAnswer.trim() || feedback !== null || isCheckingAnswer) {
      return;
    }

    try {
      setIsCheckingAnswer(true);

      const response = await fetch("/api/evaluate-answer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: currentQuestion.question,
          expectedKeywords: currentQuestion.expectedKeywords,
          studentAnswer,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to evaluate answer");
      }

      const data = await response.json();
      const receivedScore = Number(data.score) || 0;

      setScore(receivedScore);
      setFeedback(data.feedback);
      setAnswerScores((previousScores) => [...previousScores, receivedScore]);
    } catch (error) {
      setScore(0);
      setFeedback("Something went wrong while checking your answer.");
      setAnswerScores((previousScores) => [...previousScores, 0]);
    } finally {
      setIsCheckingAnswer(false);
    }
  }

  function handleNextQuestion() {
    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    if (isLastQuestion) {
      const finalScore = answerScores.reduce((sum, item) => sum + item, 0);

      router.push(
        `/results?score=${finalScore}&total=${totalPossibleScore}&questions=${questions.length}`
      );

      return;
    }

    setCurrentQuestionIndex((previousIndex) => previousIndex + 1);
    setStudentAnswer("");
    setFeedback(null);
    setScore(null);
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

          <div className="mt-4 rounded-xl bg-green-50 p-4 text-sm text-green-800">
            Questions and feedback are currently coming from mock API routes.
            Later, these same routes will use AI to generate board-level
            questions and detailed feedback.
          </div>
        </div>

        <div className="mb-4 rounded-full bg-slate-200">
          <div
            className="rounded-full bg-blue-600 px-3 py-1 text-center text-sm font-medium text-white transition-all"
            style={{
              width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
            }}
          >
            {currentQuestionIndex + 1}/{questions.length}
          </div>
        </div>

        <div className="mb-4 rounded-xl bg-white p-4 text-sm font-medium text-slate-700 shadow-sm">
          Current Score: {totalScore}/{totalPossibleScore}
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
            disabled={!studentAnswer.trim() || feedback !== null || isCheckingAnswer}
            className="mt-4 w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {isCheckingAnswer ? "Checking Answer..." : "Submit Answer"}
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
                {currentQuestionIndex < questions.length - 1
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