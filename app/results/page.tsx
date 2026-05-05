import Link from "next/link";



export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <section className="mx-auto max-w-3xl">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-medium text-blue-600">Practice Complete</p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Your Results
          </h1>

          <p className="mt-4 text-slate-600">
            Great job completing your viva practice session.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-blue-50 p-5">
              <p className="text-sm text-slate-600">Overall Score</p>
              <p className="mt-2 text-3xl font-bold text-blue-700">Good</p>
            </div>

            <div className="rounded-2xl bg-green-50 p-5">
              <p className="text-sm text-slate-600">Questions</p>
              <p className="mt-2 text-3xl font-bold text-green-700">3</p>
            </div>

            <div className="rounded-2xl bg-purple-50 p-5">
              <p className="text-sm text-slate-600">Status</p>
              <p className="mt-2 text-3xl font-bold text-purple-700">Done</p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-slate-50 p-6 text-left">
            <h2 className="text-lg font-semibold">Feedback Summary</h2>

            <ul className="mt-4 space-y-3 text-slate-700">
              <li>✅ You completed all practice questions.</li>
              <li>✅ You attempted answers instead of skipping.</li>
              <li>💡 Next, we will add proper score tracking.</li>
              <li>💡 Later, AI will generate real feedback.</li>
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