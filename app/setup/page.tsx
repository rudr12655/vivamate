"use client";
import { useRouter } from "next/navigation";


import { useState } from "react";


export default function SetupPage() {
    const router = useRouter();
  const [classLevel, setClassLevel] = useState("10");
  const [subject, setSubject] = useState("Science");
  const [chapter, setChapter] = useState("Electricity");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState("5");

  function handleStartPractice(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const params = new URLSearchParams({
    classLevel,
    subject,
    chapter,
    difficulty,
    count: questionCount,
  });

  router.push(`/practice?${params.toString()}`);
}

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">VivaMate</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Set up your practice
          </h1>
          <p className="mt-3 text-slate-600">
            Choose your class, subject, chapter, and difficulty level.
          </p>
        </div>

        <form
          onSubmit={handleStartPractice}
          className="rounded-2xl bg-white p-6 shadow-sm"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Class
              </label>
              <select
                value={classLevel}
                onChange={(event) => setClassLevel(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Subject
              </label>
              <select
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="Science">Science</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="Computer Science">Computer Science</option>
                <option value="English">English</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Chapter
              </label>
              <select
                value={chapter}
                onChange={(event) => setChapter(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="Electricity">Electricity</option>
                <option value="Light">Light</option>
                <option value="Acids, Bases and Salts">
                  Acids, Bases and Salts
                </option>
                <option value="Chemical Reactions">
                  Chemical Reactions
                </option>
                <option value="Life Processes">Life Processes</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Number of questions
              </label>
              <select
                value={questionCount}
                onChange={(event) => setQuestionCount(event.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="3">3 Questions</option>
                <option value="5">5 Questions</option>
                <option value="10">10 Questions</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Start Practice
          </button>
        </form>
      </section>
    </main>
  );
}