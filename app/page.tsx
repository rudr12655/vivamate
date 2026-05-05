import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-6 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          For Class 9–12 Students
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
          Practice viva and oral exams with AI
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          VivaMate helps students prepare for school viva, practical exams,
          oral tests, and presentations with instant AI-style feedback.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/setup"
            className="rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Start Practice
          </Link>

          <a
            href="#features"
            className="rounded-xl border border-slate-300 px-6 py-3 text-base font-semibold text-slate-700 transition hover:bg-white"
          >
            See Features
          </a>
        </div>

        <div
          id="features"
          className="mt-16 grid w-full gap-6 text-left sm:grid-cols-3"
        >
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Viva Questions</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Practice chapter-wise questions for Science, Physics, Chemistry,
              Biology, and more.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Instant Feedback</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Get marks, missing keywords, better answers, and improvement tips.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Student Friendly</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Simple explanations made for class 9 to 12 students.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}